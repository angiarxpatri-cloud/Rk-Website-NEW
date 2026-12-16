# Shared deployment helpers. Dot-source only. Settings are administrator-controlled.
$ErrorActionPreference='Stop'
function Get-RKSettings([string]$Settings){
 $c=Get-Content -LiteralPath $Settings -Raw | ConvertFrom-Json
 if($c.environment -notin @('staging','production')){throw 'Invalid environment'}
 $expected="C:\WebHosting\RKLifeCare\$($c.environment)"
 if([IO.Path]::GetFullPath([string]$c.root).TrimEnd('\') -ne $expected){throw 'Use the dedicated environment root; no arbitrary paths'}
 if([int]$c.port -lt 1024 -or [int]$c.port -gt 65535 -or [int]$c.port -in @(3000,8080,8530,8531,27017)){throw 'Unsafe or reserved port'}
 foreach($p in @($c.nodeExe,$c.npmCli)){if(-not [IO.Path]::IsPathRooted($p) -or -not (Test-Path -LiteralPath $p -PathType Leaf)){throw 'Node or npm CLI missing'}}
 $c.root=$expected; return $c
}
function Invoke-RKNode($c,[string[]]$Arguments){& $c.nodeExe @Arguments; if($LASTEXITCODE -ne 0){throw "Node command failed (exit $LASTEXITCODE). See local output."}}
function Get-RKRelease($c,[string]$Release){if($Release -notmatch '^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$'){throw 'Invalid release ID'}; Join-Path (Join-Path $c.root 'releases') $Release}
function Get-RKEnv($c){Join-Path $c.root 'shared\config\app.env'}
function Assert-RKPortFree($c){if(Get-NetTCPConnection -State Listen -LocalPort ([int]$c.port) -ErrorAction SilentlyContinue){throw 'Port occupied; do not stop unrelated processes'}}
function Assert-RKBuild([string]$Release){if(-not (Test-Path -LiteralPath (Join-Path $Release '.next\BUILD_ID') -PathType Leaf) -or -not (Test-Path -LiteralPath (Join-Path $Release 'deployment\build-passed.json') -PathType Leaf)){throw 'Build and gate evidence required'}; $proof=Get-Content -LiteralPath (Join-Path $Release 'deployment\build-passed.json') -Raw | ConvertFrom-Json; if($proof.buildId -ne (Get-Content -LiteralPath (Join-Path $Release '.next\BUILD_ID') -Raw).Trim()){throw 'Build ID does not match gate evidence'}}
function Test-RKHealth($c){try{$r=Invoke-RestMethod -Uri "http://127.0.0.1:$($c.port)/api/health" -TimeoutSec 5;return ($r.status -eq 'ok')}catch{return $false}}

function Test-RKReady($c){try{$r=Invoke-RestMethod -Uri "http://127.0.0.1:$($c.port)/api/ready" -TimeoutSec 12;return ($r.status -eq 'ready')}catch{return $false}}
