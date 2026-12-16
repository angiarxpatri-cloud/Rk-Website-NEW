# Verifies hashes and exact media file count; not a database restore test.
param([Parameter(Mandatory)][string]$Settings,[Parameter(Mandatory)][string]$BackupId)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;if($BackupId -notmatch '^rk-\d{8}-\d{6}$'){throw 'Invalid backup ID'}
$dest=Join-Path $c.root "shared\backups\$BackupId";$db=Get-Content -LiteralPath (Join-Path $dest 'database.json') -Raw | ConvertFrom-Json
if($db.database -ne "rklifecare_$($c.environment)" -or (Get-FileHash -LiteralPath (Join-Path $dest 'database.archive.gz')).Hash -ne $db.sha256){throw 'Database archive integrity failed'}
$media=Join-Path $dest 'private';$manifest=Get-Content -LiteralPath (Join-Path $dest 'media.json') -Raw | ConvertFrom-Json
if(@(Get-ChildItem -LiteralPath $media -Recurse -File -Force).Count -ne @($manifest.files).Count){throw 'Media file count mismatch'}
foreach($f in $manifest.files){$path=[IO.Path]::GetFullPath((Join-Path $media $f.path));if(-not $path.StartsWith($media+'\',[StringComparison]::OrdinalIgnoreCase) -or (Get-FileHash -LiteralPath $path).Hash -ne $f.sha256){throw 'Media integrity failed'}}
Write-Output 'Archive and media hashes match. Restore and application verification still required.'
