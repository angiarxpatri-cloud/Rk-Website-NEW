# Optional daily backup task, disabled on registration. Account needs approved read/storage rights.
[CmdletBinding(SupportsShouldProcess)]param([Parameter(Mandatory)][string]$Settings,[Parameter(Mandatory)][string]$ServiceAccount,[Parameter(Mandatory)][string]$BackupUser,[Parameter(Mandatory)][switch]$ConsistencyReviewed)
. "$PSScriptRoot\deploy-common.ps1"
$c=Get-RKSettings $Settings;if(-not $ConsistencyReviewed -or $BackupUser -notmatch '^[a-zA-Z0-9_-]{1,64}$' -or $ServiceAccount -match '(?i)(administrator|system|localservice|networkservice)$'){throw 'Invalid account or missing consistency approval'}
$name="RKLifeCare-$($c.environment)-Backup";if(Get-ScheduledTask -TaskName $name -ErrorAction SilentlyContinue){throw 'Task exists; review manually'}
$runner=Join-Path $c.root 'scripts\backup-run.ps1';$stable=Join-Path $c.root 'deployment\settings.json';if(-not(Test-Path $runner)){throw 'Prepare environment first'}
if($PSCmdlet.ShouldProcess($name,'Register disabled daily backup task')){
 $cred=Get-Credential -UserName $ServiceAccount -Message 'Approved restricted backup account';if($cred.UserName -ne $ServiceAccount){throw 'Account mismatch'}
 $password=$cred.GetNetworkCredential().Password
 try{$action=New-ScheduledTaskAction -Execute "$env:SystemRoot\System32\WindowsPowerShell\v1.0\powershell.exe" -Argument "-NoProfile -NonInteractive -File `"$runner`" -Settings `"$stable`" -BackupUser $BackupUser -ConsistencyReviewed" -WorkingDirectory $c.root
 $trigger=New-ScheduledTaskTrigger -Daily -At '02:00';$options=New-ScheduledTaskSettingsSet -MultipleInstances IgnoreNew -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 2)
 Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $options -User $ServiceAccount -Password $password -RunLevel Limited -Description 'RK Life Care dedicated backup task' | Out-Null
 Disable-ScheduledTask -TaskName $name | Out-Null}finally{$password=$null;$cred=$null}
 Write-Output 'Disabled task registered. Validate manual backup and restore first; enable only after approval.'
}
