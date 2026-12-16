# Run from a restricted Windows Task Scheduler account. This does not install a task.
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)
$node = (Get-Command node.exe -ErrorAction Stop).Source
# Production needs both RK_ENV=production in .env.local and NODE_ENV=production.
# Nonproduction worker also uses NODE_ENV=production but RK_ENV stays development/test/staging.
$env:NODE_ENV = 'production'
& $node --env-file=.env.local scripts/backend-worker.mjs
exit $LASTEXITCODE
