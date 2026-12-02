param(
  [Parameter(Mandatory = $true)]
  [string]$RepoPath,
  [Parameter(Mandatory = $true)]
  [string]$ExpectedCommit
)

$ErrorActionPreference = 'Stop'
$root = (Resolve-Path $RepoPath).Path
$gitEntry = Get-Item (Join-Path $root '.git') -Force
if ($gitEntry.PSIsContainer) {
  throw 'Target must be an isolated linked worktree, not a primary checkout.'
}

$head = (& git -C $root rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0) {
  throw 'Unable to resolve target worktree HEAD.'
}
if ($head -ne $ExpectedCommit) {
  throw "Target HEAD $head does not match expected commit $ExpectedCommit."
}

$dirty = @(& git -C $root status --porcelain)
if ($LASTEXITCODE -ne 0) {
  throw 'Unable to inspect target worktree status.'
}
if ($dirty.Count -gt 0) {
  throw 'Target worktree must be clean before sparse materialization.'
}

& git -C $root sparse-checkout init --cone
if ($LASTEXITCODE -ne 0) {
  throw 'Unable to initialize cone-mode sparse checkout.'
}
& git -C $root sparse-checkout set .github docs public scripts src tools BLOB_C0E2_COMPOUND_DELTA
if ($LASTEXITCODE -ne 0) {
  throw 'Unable to apply the dependency-qualified sparse paths.'
}

$visible = @(& git -C $root ls-files -t | Where-Object { $_ -match '^H ' })
if ($LASTEXITCODE -ne 0) {
  throw 'Unable to verify materialized tracked files.'
}

[pscustomobject]@{
  worktree = $root
  commit = $head
  visibleTrackedFiles = $visible.Count
  sparsePaths = @(& git -C $root sparse-checkout list)
  expansion = 'git -C <worktree> sparse-checkout disable'
} | ConvertTo-Json -Depth 3
