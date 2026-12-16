# Builds an extracted, reviewed release. Does not switch releases or mutate DB.
[CmdletBinding()]param([Parameter(Mandatory)][string]$Settings,[Parameter(Mandatory)][string]$Release)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;$dir=Get-RKRelease $c $Release;$envFile=Get-RKEnv $c
if(-not(Test-Path -LiteralPath "$dir\package-lock.json" -PathType Leaf)){throw 'No lockfile. Resolve on a connected development machine, review, commit, then retry.'}
if((Get-PSDrive C).Free -lt 5GB){throw 'Less than 5 GB free; review disk capacity'}
$lock=[IO.File]::Open((Join-Path $c.root 'deployment\build.lock'),'OpenOrCreate','ReadWrite','None')
try{Push-Location $dir;try{
 $marker=Join-Path $dir 'deployment\build-passed.json';if(Test-Path $marker){Remove-Item -LiteralPath $marker -Force}
 if(Test-Path -LiteralPath '.env.local'){throw 'Remove release-local environment file; shared app.env required'}
 Invoke-RKNode $c @("--env-file=$envFile",'scripts/deploy-preflight.mjs',$c.environment,$c.root)
 Invoke-RKNode $c @($c.npmCli,'ci','--include=dev')
 Invoke-RKNode $c @($c.npmCli,'audit','--audit-level=high')
 foreach($script in 'lint','typecheck','test','check:syntax'){Invoke-RKNode $c @($c.npmCli,'run',$script)}
 Invoke-RKNode $c @("--env-file=$envFile",'scripts/backend-check.mjs')
 Invoke-RKNode $c @("--env-file=$envFile",$c.npmCli,'run','build')
 if(-not(Test-Path '.next\BUILD_ID')){throw 'Missing Next.js build output'}
 @{release=$Release;at=(Get-Date).ToUniversalTime().ToString('o');lockHash=(Get-FileHash package-lock.json).Hash;configHash=(Get-FileHash -LiteralPath $envFile).Hash;buildId=(Get-Content .next\BUILD_ID -Raw).Trim()} | ConvertTo-Json | Set-Content -LiteralPath $marker -Encoding UTF8
 Write-Output 'Build gate passed. Live QA and release approval still required.'
 }finally{Pop-Location}}finally{$lock.Dispose()}
