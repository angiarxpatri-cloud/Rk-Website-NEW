# Read-only, no credentials or process command lines. Run in Windows PowerShell 5.1.
$ErrorActionPreference = 'Stop'
$os = Get-CimInstance Win32_OperatingSystem
$cs = Get-CimInstance Win32_ComputerSystem
[pscustomobject]@{ OS=$os.Caption; Build=$os.BuildNumber; RAM_GB=[math]::Round($cs.TotalPhysicalMemory/1GB,2); FreeRAM_GB=[math]::Round($os.FreePhysicalMemory/1MB,2) } | Format-List
Get-CimInstance Win32_Processor | Select-Object Name,NumberOfCores,NumberOfLogicalProcessors | Format-Table
Get-CimInstance Win32_LogicalDisk -Filter 'DriveType=3' | Select-Object DeviceID,@{n='FreeGB';e={[math]::Round($_.FreeSpace/1GB,2)}},@{n='SizeGB';e={[math]::Round($_.Size/1GB,2)}} | Format-Table
foreach($tool in 'node.exe','npm.cmd','mongod.exe','mongosh.exe','mongodump.exe','mongorestore.exe','cloudflared.exe') { $cmd=Get-Command $tool -ErrorAction SilentlyContinue; if($cmd){ Write-Output "--- $tool ---"; & $cmd.Source --version } else { Write-Output "$tool not on PATH (may still be installed)" } }
Get-Service | Where-Object {$_.Name -match 'mongo|cloudflar|W3SVC|WSUS|RKLifeCare'} | Select-Object Name,Status,StartType | Format-Table
Get-NetTCPConnection -State Listen | Sort-Object LocalPort | Select-Object LocalAddress,LocalPort,OwningProcess -Unique | Format-Table -AutoSize
Get-Process node,cloudflared,mongod -ErrorAction SilentlyContinue | Select-Object Id,ProcessName,CPU,@{n='RAM_MB';e={[math]::Round($_.WorkingSet64/1MB,1)}} | Format-Table
Get-NetFirewallProfile | Select-Object Name,Enabled,DefaultInboundAction | Format-Table
Get-NetAdapter | Select-Object Name,Status,LinkSpeed | Format-Table
if(Get-Module -ListAvailable WebAdministration){Import-Module WebAdministration; Get-Website | Select-Object Name,State,@{n='Bindings';e={($_.Bindings.Collection.bindingInformation -join ', ')}} | Format-Table}
foreach($port in 3100,3101){$used=@(Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue).Count; Write-Output "Candidate port $port occupied: $($used -gt 0)"}
