# Release activation only. No migrations, DNS changes or unrelated process termination.
[CmdletBinding(SupportsShouldProcess)]param([Parameter(Mandatory)][string]$Settings,[Parameter(Mandatory)][string]$Release,[Parameter(Mandatory)][switch]$QAApproved)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;$dir=Get-RKRelease $c $Release;Assert-RKBuild $dir
$proof=Get-Content -LiteralPath "$dir\deployment\build-passed.json" -Raw | ConvertFrom-Json
$envFile=Get-RKEnv $c
if($proof.configHash -ne (Get-FileHash -LiteralPath $envFile).Hash -or $proof.lockHash -ne (Get-FileHash -LiteralPath "$dir\package-lock.json").Hash){throw 'Build proof no longer matches configuration'}
if(-not $QAApproved){throw 'Manual QA approval required'}
$web="RKLifeCare-$($c.environment)-Web";$worker="RKLifeCare-$($c.environment)-Worker"
foreach($name in $web,$worker){$task=Get-ScheduledTask -TaskName $name -ErrorAction Stop;if($task.Description -ne 'RK Life Care dedicated deployment task' -or $task.Actions.Arguments -notlike "*$(Join-Path $c.root 'scripts\start-production.ps1')*"){throw 'Unexpected task configuration'}}
$pointer=Join-Path $c.root 'deployment\current.txt';$old=if(Test-Path $pointer){(Get-Content $pointer -Raw).Trim()}else{''}
if($old){Assert-RKBuild (Get-RKRelease $c $old)}else{Assert-RKPortFree $c}
if($PSCmdlet.ShouldProcess($Release,"Activate $($c.environment) release after operator approval")){
 $lock=[IO.File]::Open((Join-Path $c.root 'deployment\activation.lock'),'OpenOrCreate','ReadWrite','None')
 try{
  if((Get-ScheduledTask -TaskName $worker).State -eq 'Running'){throw 'Worker running; retry after completion before disabling tasks'}
  Disable-ScheduledTask -TaskName $worker | Out-Null;Disable-ScheduledTask -TaskName $web | Out-Null
  # Allow in-flight worker to finish before stopping the web task. Refuse forced worker interruption.
  if((Get-ScheduledTask -TaskName $worker).State -eq 'Running'){throw 'Worker still running; wait for completion, then retry. Tasks remain disabled.'}
  if((Get-ScheduledTask -TaskName $web).State -eq 'Running'){Stop-ScheduledTask -TaskName $web -ErrorAction Stop}
  Start-Sleep -Seconds 3;Assert-RKPortFree $c
  try{
   Set-Content -LiteralPath $pointer -Value $Release -Encoding ASCII
   Enable-ScheduledTask -TaskName $web | Out-Null;Start-ScheduledTask -TaskName $web
   $ok=$false;for($i=0;$i -lt 15;$i++){Start-Sleep -Seconds 2;if((Test-RKHealth $c) -and (Test-RKReady $c)){$ok=$true;break}}
   if(-not $ok){throw 'Candidate liveness or readiness failed'}
   Enable-ScheduledTask -TaskName $worker | Out-Null
   if($old){Set-Content -LiteralPath (Join-Path $c.root 'deployment\previous.txt') -Value $old -Encoding ASCII}
   Write-Output 'Local liveness and readiness passed. External smoke checks are mandatory. No DNS changed.'
  }catch{
   Disable-ScheduledTask -TaskName $worker | Out-Null;Disable-ScheduledTask -TaskName $web | Out-Null;Stop-ScheduledTask -TaskName $web
   if($old){Set-Content -LiteralPath $pointer -Value $old -Encoding ASCII;Start-Sleep -Seconds 3;Assert-RKPortFree $c;Enable-ScheduledTask -TaskName $web | Out-Null;Start-ScheduledTask -TaskName $web;Write-Warning 'Previous pointer restored; check liveness and re-enable worker only after verification.'}else{Remove-Item -LiteralPath $pointer -ErrorAction SilentlyContinue}
   throw 'Activation failed. Inspect dedicated task logs; no database rollback attempted.'
  }
 }finally{$lock.Dispose()}
}
