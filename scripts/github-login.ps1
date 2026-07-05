$ErrorActionPreference = 'Stop'
$gh = Join-Path $env:LOCALAPPDATA 'Programs\GitHub CLI\bin\gh.exe'
& $gh auth login --hostname github.com --git-protocol https --web
if ($LASTEXITCODE -eq 0) {
    Write-Host ''
    Write-Host 'GitHub authorization completed. You can close this window.' -ForegroundColor Green
} else {
    Write-Host ''
    Write-Host 'GitHub authorization did not complete. Keep this window open and follow the prompt above.' -ForegroundColor Yellow
}
