# Copy persistent private assets to same backup ID. Pause approved writes and worker for coherent backup set.
[CmdletBinding(SupportsShouldProcess)]param([Parameter(Mandatory)][string]$Settings,[Parameter(Mandatory)][string]$BackupId,[Parameter(Mandatory)][switch]$ConsistencyReviewed)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;if($BackupId -notmatch '^rk-\d{8}-\d{6}$' -or -not $ConsistencyReviewed){throw 'Invalid backup ID or missing consistency review'}
$dest=Join-Path $c.root "shared\backups\$BackupId";$source=Join-Path $c.root 'shared\private';$media=Join-Path $dest 'private'
if(-not(Test-Path -LiteralPath (Join-Path $dest 'database.json')) -or (Test-Path $media)){throw 'Database backup required; no overwrite'}
if((Get-Item -LiteralPath $source).Attributes -band [IO.FileAttributes]::ReparsePoint){throw 'Unexpected reparse point'}
if(Get-ChildItem -LiteralPath $source -Recurse -Force | Where-Object {$_.Attributes -band [IO.FileAttributes]::ReparsePoint} | Select-Object -First 1){throw 'Reparse points refused'}
if($PSCmdlet.ShouldProcess($media,'Copy media and create integrity manifest')){
 & robocopy.exe $source $media /E /XJ /R:1 /W:2 /NFL /NDL /NJH /NJS /NP | Out-Null
 if($LASTEXITCODE -ge 8){throw 'Media copy failed'}
 $files=@(Get-ChildItem -LiteralPath $media -File -Recurse -Force | ForEach-Object {@{path=$_.FullName.Substring($media.Length+1);sha256=(Get-FileHash -LiteralPath $_.FullName).Hash;bytes=$_.Length}})
 @{files=$files;created=(Get-Date).ToUniversalTime().ToString('o')} | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $dest 'media.json') -Encoding UTF8
 Write-Output "Media manifest: $($files.Count) files. Run verify-backup.ps1."
}
