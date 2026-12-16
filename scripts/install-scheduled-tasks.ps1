# Explicit operator action: installs two dedicated tasks, never overwrites existing tasks.
[CmdletBinding(SupportsShouldProcess)]param([Parameter(Mandatory)][string]$Settings,[Parameter(Mandatory)][string]$ServiceAccount)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings
if($ServiceAccount -match '(?i)(administrator|system|localservice|networkservice)$'){throw 'Use an approved dedicated non-administrator account'}
$names=@("RKLifeCare-$($c.environment)-Web","RKLifeCare-$($c.environment)-Worker")
foreach($name in $names){if(Get-ScheduledTask -TaskName $name -ErrorAction SilentlyContinue){throw "Task already exists: $name"}}
$stableSettings=Join-Path $c.root 'deployment\settings.json';$runner=Join-Path $c.root 'scripts\start-production.ps1'
if(-not(Test-Path $runner) -or -not(Test-Path $stableSettings)){throw 'Prepare environment first'}
if($PSCmdlet.ShouldProcess(($names -join ', '),'Register restricted Windows scheduled tasks')){
 $cred=Get-Credential -UserName $ServiceAccount -Message 'Dedicated task account, not database credentials'
 if($cred.UserName -ne $ServiceAccount){throw 'Account mismatch'}
 $password=$cred.GetNetworkCredential().Password
 $created=@()
 try{
  foreach($mode in 'web','worker'){
   $name="RKLifeCare-$($c.environment)-$mode"
   $action=New-ScheduledTaskAction -Execute "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe" -Argument "-NoProfile -NonInteractive -File `"$runner`" -Settings `"$stableSettings`" -Mode $mode" -WorkingDirectory $c.root
   if($mode -eq 'web'){$trigger=New-ScheduledTaskTrigger -AtStartup;$options=New-ScheduledTaskSettingsSet -MultipleInstances IgnoreNew -StartWhenAvailable -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 2) -ExecutionTimeLimit ([TimeSpan]::Zero)}else{$trigger=New-ScheduledTaskTrigger -Daily -At '00:00';$repeat=New-ScheduledTaskTrigger -Once -At (Get-Date).Date -RepetitionInterval (New-TimeSpan -Minutes 5) -RepetitionDuration (New-TimeSpan -Days 1);$trigger.Repetition=$repeat.Repetition;$options=New-ScheduledTaskSettingsSet -MultipleInstances IgnoreNew -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Minutes 30)}
   Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $options -User $ServiceAccount -Password $password -RunLevel Limited -Description 'RK Life Care dedicated deployment task' -ErrorAction Stop | Out-Null
   $created+=$name;Disable-ScheduledTask -TaskName $name | Out-Null
  }
 }catch{foreach($name in $created){Unregister-ScheduledTask -TaskName $name -Confirm:$false};throw}finally{$password=$null;$cred=$null}
 Write-Output 'Tasks installed disabled. Activate only after build and manual QA approval.'
}
