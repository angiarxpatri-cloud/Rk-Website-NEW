# Scheduled backup runner: online DB+media copies are NOT an atomic snapshot.
# Enable only after consistency and capacity review. For consistent recovery pause writes/worker via approved window.
param([Parameter(Mandatory)][string]$Settings,[Parameter(Mandatory)][string]$BackupUser,[Parameter(Mandatory)][switch]$ConsistencyReviewed)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;if(-not $ConsistencyReviewed){throw 'Consistency review required'}
$lock=[IO.File]::Open((Join-Path $c.root 'shared\backups\backup.lock'),'OpenOrCreate','ReadWrite','None')
$id='rk-'+(Get-Date -Format 'yyyyMMdd-HHmmss');$log=Join-Path $c.root "shared\logs\backup-$id.log"
try{
 & "$PSScriptRoot\backup-mongodb.ps1" -Settings $Settings -BackupUser $BackupUser -BackupId $id -ConsistencyReviewed -Confirm:$false
 & "$PSScriptRoot\backup-media.ps1" -Settings $Settings -BackupId $id -ConsistencyReviewed -Confirm:$false
 & "$PSScriptRoot\verify-backup.ps1" -Settings $Settings -BackupId $id
 "$(Get-Date -Format o) hashes verified; restore pending" | Set-Content -LiteralPath $log
}catch{"$(Get-Date -Format o) backup failed; inspect restricted task output" | Set-Content -LiteralPath $log;throw 'Backup failed'}finally{$lock.Dispose()}
