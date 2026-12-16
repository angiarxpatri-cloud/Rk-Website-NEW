# Preview retention candidates only. Operator must verify off-server copy and remove explicitly.
param([Parameter(Mandatory)][string]$Settings,[ValidateRange(7,365)][int]$KeepDays=30)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;$cutoff=(Get-Date).AddDays(-$KeepDays)
Get-ChildItem -LiteralPath (Join-Path $c.root 'shared\backups') -Directory | Where-Object {$_.Name -match '^rk-\d{8}-\d{6}$' -and $_.CreationTime -lt $cutoff -and -not($_.Attributes -band [IO.FileAttributes]::ReparsePoint)} | Select-Object Name,CreationTime
Write-Output 'Preview only. Do not delete backups until retention and off-server copy are approved.'
