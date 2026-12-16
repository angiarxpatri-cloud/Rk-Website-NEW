# Restore a reviewed RK archive into rklifecare_restore only, without --drop.
[CmdletBinding(SupportsShouldProcess)]param([Parameter(Mandatory)][string]$Settings,[Parameter(Mandatory)][string]$BackupId,[Parameter(Mandatory)][string]$RestoreUser,[Parameter(Mandatory)][switch]$EmptyRestoreDatabaseConfirmed)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;if($BackupId -notmatch '^rk-\d{8}-\d{6}$' -or $RestoreUser -notmatch '^[a-zA-Z0-9_-]{1,64}$' -or -not $EmptyRestoreDatabaseConfirmed){throw 'Confirm isolated empty restore database and valid inputs'}
& "$PSScriptRoot\verify-backup.ps1" -Settings $Settings -BackupId $BackupId
$archive=Join-Path $c.root "shared\backups\$BackupId\database.archive.gz";$source="rklifecare_$($c.environment)"
if($PSCmdlet.ShouldProcess('rklifecare_restore','Restore isolated namespace; interactive password prompt')){
 $restore=(Get-Command mongorestore.exe -ErrorAction Stop).Source
 & $restore '--host=127.0.0.1' '--port=27017' "--username=$RestoreUser" '--authenticationDatabase=rklifecare_restore' "--archive=$archive" '--gzip' "--nsInclude=$source.*" "--nsFrom=$source.*" '--nsTo=rklifecare_restore.*' '--stopOnError'
 if($LASTEXITCODE -ne 0){throw 'Restore failed; do not retry on populated DB without review'}
 Write-Output 'Restore command completed. Verify record counts and copied media in isolated test application with SMTP disabled.'
}
