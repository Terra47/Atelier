<#
.SYNOPSIS
Installs Atelier as an agent skill (Windows PowerShell).

.DESCRIPTION
Builds the skill folder <skills dir>\atelier with SKILL.md and references\ of one language,
plus the scripts\ folder (verify.mjs and shoot.mjs). It never overwrites an existing
installation unless you pass -Force, uses no network and deletes nothing.

Skills folders:
  claude, project  <Target>\.claude\skills\atelier       claude, user  ~\.claude\skills\atelier
  agents, project  <Target>\.agents\skills\atelier       agents, user  ~\.agents\skills\atelier

.EXAMPLE
.\install.ps1 -Lang en

.EXAMPLE
.\install.ps1 -Lang pt-br -Scope user -Tool all -DryRun
#>
param(
  [string]$Target = (Get-Location).Path,
  [ValidateSet('en', 'pt-br', 'es')][string]$Lang = 'en',
  [ValidateSet('project', 'user')][string]$Scope = 'project',
  [string[]]$Tool = @('claude'),
  [switch]$DryRun,
  [switch]$Force
)

$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$src = Join-Path $here $Lang
if (-not (Test-Path (Join-Path $src 'SKILL.md'))) { throw "Language folder not found: $src" }
if (-not (Test-Path (Join-Path $here 'scripts\verify.mjs'))) { throw "scripts folder not found next to the installer" }
if ($Scope -eq 'project' -and -not (Test-Path $Target -PathType Container)) { throw "Target folder not found: $Target" }
if ($Tool -contains 'all') { $Tool = @('claude', 'agents') }
foreach ($t in $Tool) { if ($t -notin @('claude', 'agents')) { throw "Unknown tool '$t'. Use claude, agents or all." } }

$base = if ($Scope -eq 'user') { $HOME } else { (Resolve-Path $Target).Path }
if ($DryRun) { Write-Host 'Dry run: nothing will be written.' }

foreach ($t in $Tool) {
  $skills = Join-Path $base ".$t\skills"
  $dest = Join-Path $skills 'atelier'
  if ((Test-Path $dest) -and -not $Force) {
    Write-Host "$dest already exists and was left as it is (use -Force to update it)."
    continue
  }
  if (-not $DryRun) {
    New-Item -ItemType Directory -Path $dest -Force | Out-Null
    Copy-Item (Join-Path $src 'SKILL.md') $dest -Force
    Copy-Item (Join-Path $src 'references') $dest -Recurse -Force
    Copy-Item (Join-Path $here 'scripts') $dest -Recurse -Force
  }
  $count = (Get-ChildItem $src -Recurse -File).Count + (Get-ChildItem (Join-Path $here 'scripts') -File).Count
  Write-Host "Atelier ($Lang, $count files) -> $dest"
}

Write-Host ''
Write-Host 'Done. Start a new session in your AI tool and ask for a front-end task, or name the skill: atelier.'
Write-Host 'The checker needs Node 18 or newer: node <skill folder>\scripts\verify.mjs <file or folder>'
