# Database-only dump, no other DBs. Protected password-only tools config required.
[CmdletBinding(SupportsShouldProcess)]param([Parameter(Mandatory)][string]$Settings,[Parameter(Mandatory)][string]$BackupUser,[Parameter(Mandatory)][string]$BackupId,[Parameter(Mandatory)][switch]$ConsistencyReviewed)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;if($BackupUser -notmatch '^[a-zA-Z0-9_-]{1,64}$' -or $BackupId -notmatch '^rk-\d{8}-\d{6}$' -or -not $ConsistencyReviewed){throw 'Invalid backup input; confirm consistency plan'}
$db="rklifecare_$($c.environment)";$config=Join-Path $c.root 'shared\config\dump-password.yml'
# Require exactly one password key; no URI or other options in the credential file.
$lines=@(Get-Content -LiteralPath $config | Where-Object {$_.Trim() -ne ''});if($lines.Count -ne 1 -or $lines[0] -notmatch '^password:\s+"(?:[^"\\]|\\.)+"\s*$'){throw 'Use a single quoted password field in restricted YAML'}
$dest=Join-Path $c.root "shared\backups\$BackupId";if(Test-Path $dest){throw 'Backup destination already exists'}
if($PSCmdlet.ShouldProcess($db,'Create compressed database archive')){
 New-Item -ItemType Directory -Path $dest | Out-Null
 $archive=Join-Path $dest 'database.archive.gz';$dump=(Get-Command mongodump.exe -ErrorAction Stop).Source
 & $dump "--config=$config" '--host=127.0.0.1' '--port=27017' "--db=$db" "--username=$BackupUser" "--authenticationDatabase=$db" "--archive=$archive" '--gzip'
 if($LASTEXITCODE -ne 0 -or -not(Test-Path $archive) -or (Get-Item $archive).Length -eq 0){throw 'Database backup failed; incomplete folder retained for review'}
 @{database=$db;created=(Get-Date).ToUniversalTime().ToString('o');sha256=(Get-FileHash $archive).Hash;bytes=(Get-Item $archive).Length} | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $dest 'database.json') -Encoding UTF8
 Write-Output 'Database archive created and hashed. Restore verification still required.'
}
