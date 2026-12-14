<#
.SYNOPSIS
  Run a command inside the project's Linux toolchain container.
.EXAMPLE
  ./scripts/docker.ps1 bun install
  ./scripts/docker.ps1 bun run build
  ./scripts/docker.ps1 -Ports bun run dev     # publishes http://localhost:1420
  ./scripts/docker.ps1 -Build                 # (re)build the toolchain image
#>
param(
  [switch]$Ports,
  [switch]$Build,
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$Command
)

$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')

if ($Build) {
  docker compose build dev
  exit $LASTEXITCODE
}

if (-not $Command -or $Command.Count -eq 0) { $Command = @('bash') }

$runArgs = @('compose', 'run', '--rm')
if ($Ports) { $runArgs += '--service-ports' }
$runArgs += 'dev'
$runArgs += $Command

& docker @runArgs
exit $LASTEXITCODE
