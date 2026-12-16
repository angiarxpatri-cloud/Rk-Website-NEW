# Application rollback only; requires compatibility review and the previous build's matching configuration.
[CmdletBinding(SupportsShouldProcess)]param([Parameter(Mandatory)][string]$Settings,[Parameter(Mandatory)][switch]$QAApproved)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;$previous=(Get-Content -LiteralPath (Join-Path $c.root 'deployment\previous.txt') -Raw).Trim()
if(-not $QAApproved){throw 'Review database and configuration compatibility first'}
if($PSCmdlet.ShouldProcess($previous,'Rollback application release')){& "$PSScriptRoot\deploy-production.ps1" -Settings $Settings -Release $previous -QAApproved}
