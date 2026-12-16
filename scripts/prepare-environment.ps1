# Creates only dedicated empty directories and copies config templates. Run elevated after audit.
[CmdletBinding(SupportsShouldProcess)]param([Parameter(Mandatory)][string]$Settings)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings
if($PSCmdlet.ShouldProcess($c.root,'Create dedicated deployment directories and templates')){
 foreach($dir in 'releases','shared\config','shared\private','shared\logs','shared\backups','scripts','deployment','temporary'){New-Item -ItemType Directory -Path (Join-Path $c.root $dir) -Force | Out-Null}
 $dest=Join-Path $c.root 'deployment\settings.json';if(-not(Test-Path $dest)){Copy-Item -LiteralPath $Settings -Destination $dest}
 $envTemplate=Join-Path $c.root 'shared\config\app.env.example';if(-not(Test-Path $envTemplate)){Copy-Item -LiteralPath "$PSScriptRoot\..\deployment\app.$($c.environment).env.example" -Destination $envTemplate}
 foreach($file in 'deploy-common.ps1','start-production.ps1','health-check.ps1','backup-mongodb.ps1','backup-media.ps1','verify-backup.ps1','backup-retention.ps1','backup-run.ps1'){ $target=Join-Path $c.root "scripts\$file";if(-not(Test-Path $target)){Copy-Item -LiteralPath (Join-Path $PSScriptRoot $file) -Destination $target}}
 Write-Output 'Directories created. Restrict ACLs BEFORE creating app.env or backup credentials. Existing files not overwritten.'
}
