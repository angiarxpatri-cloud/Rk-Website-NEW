# Dedicated task action. Uses current release pointer or an explicitly named candidate.
[CmdletBinding()]param([Parameter(Mandatory)][string]$Settings,[string]$Release,[ValidateSet('web','worker')][string]$Mode='web')
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;if(-not $Release){$Release=(Get-Content -LiteralPath (Join-Path $c.root 'deployment\current.txt') -Raw).Trim()}
$dir=Get-RKRelease $c $Release;Assert-RKBuild $dir;$envFile=Get-RKEnv $c
$proof=Get-Content -LiteralPath "$dir\deployment\build-passed.json" -Raw | ConvertFrom-Json
if($proof.configHash -ne (Get-FileHash -LiteralPath $envFile).Hash -or $proof.lockHash -ne (Get-FileHash -LiteralPath "$dir\package-lock.json").Hash){throw 'Configuration or lockfile changed; rebuild and review'}
Push-Location $dir
try{Invoke-RKNode $c @("--env-file=$envFile",'scripts/deploy-preflight.mjs',$c.environment,$c.root)
 if($Mode -eq 'web'){Assert-RKPortFree $c;$args2=@("--env-file=$envFile",'node_modules/next/dist/bin/next','start','-H','127.0.0.1','-p',[string]$c.port)}else{$args2=@("--env-file=$envFile",'scripts/backend-worker.mjs')}
 $log=Join-Path $c.root ('shared\logs\'+$Mode+'-'+(Get-Date -Format 'yyyyMMdd-HHmmss')+'-'+$PID+'.log')
 # Capture app stdout/stderr in restricted logs; do not print environment values.
 & $c.nodeExe @args2 2>&1 | Out-File -FilePath $log -Encoding utf8
 $code=$LASTEXITCODE
 if($code -ne 0){throw "$Mode process exited with code $code; inspect restricted log"}
}finally{Pop-Location}
