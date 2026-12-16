# Read-only liveness and local resource snapshot; no database credentials printed.
param([Parameter(Mandatory)][string]$Settings)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;$os=Get-CimInstance Win32_OperatingSystem
[pscustomobject]@{ Environment=$c.environment; LocalHealth=(Test-RKHealth $c); Readiness=(Test-RKReady $c); FreeRAM_GB=[math]::Round($os.FreePhysicalMemory/1MB,2); FreeDisk_GB=[math]::Round((Get-PSDrive C).Free/1GB,2) } | Format-List
Get-Service | Where-Object {$_.Name -match 'mongo|cloudflar'} | Select-Object Name,Status
Get-ScheduledTask -TaskName "RKLifeCare-$($c.environment)-*" -ErrorAction SilentlyContinue | Select-Object TaskName,State
Get-ChildItem -LiteralPath (Join-Path $c.root 'shared\backups') -Directory -ErrorAction SilentlyContinue | Sort-Object LastWriteTime -Descending | Select-Object -First 3 Name,LastWriteTime
if(-not(Test-RKHealth $c) -or -not(Test-RKReady $c)){exit 1}
