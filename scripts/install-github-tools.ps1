$ErrorActionPreference = 'Stop'

$installRoot = Join-Path $env:LOCALAPPDATA 'Programs'
$downloadRoot = Join-Path $env:TEMP 'codex-github-tools'
$gitRoot = Join-Path $installRoot 'Git'
$ghRoot = Join-Path $installRoot 'GitHub CLI'

New-Item -ItemType Directory -Force -Path $installRoot, $downloadRoot | Out-Null

function Get-LatestReleaseAsset {
    param(
        [Parameter(Mandatory)] [string] $Repository,
        [Parameter(Mandatory)] [string] $AssetPattern
    )

    $headers = @{
        'Accept' = 'application/vnd.github+json'
        'User-Agent' = 'Codex-Portfolio-Publisher'
    }
    $release = Invoke-RestMethod -Headers $headers -Uri "https://api.github.com/repos/$Repository/releases/latest"
    $asset = $release.assets | Where-Object { $_.name -match $AssetPattern } | Select-Object -First 1
    if (-not $asset) {
        throw "Could not find an asset matching '$AssetPattern' for $Repository."
    }
    return $asset
}

if (-not (Test-Path (Join-Path $gitRoot 'cmd\git.exe'))) {
    Write-Host 'Downloading Git for Windows...'
    $gitAsset = Get-LatestReleaseAsset -Repository 'git-for-windows/git' -AssetPattern '^Git-[0-9].*-64-bit\.exe$'
    $gitInstaller = Join-Path $downloadRoot $gitAsset.name
    Invoke-WebRequest -UseBasicParsing -Uri $gitAsset.browser_download_url -OutFile $gitInstaller

    Write-Host 'Installing Git for the current Windows user...'
    $gitArgs = @(
        '/CURRENTUSER',
        '/VERYSILENT',
        '/NORESTART',
        '/SP-',
        '/SUPPRESSMSGBOXES',
        "/DIR=$gitRoot"
    )
    $gitProcess = Start-Process -FilePath $gitInstaller -ArgumentList $gitArgs -Wait -PassThru
    if ($gitProcess.ExitCode -ne 0) {
        throw "Git installer exited with code $($gitProcess.ExitCode)."
    }
}

Write-Host 'Downloading GitHub CLI...'
$ghAsset = Get-LatestReleaseAsset -Repository 'cli/cli' -AssetPattern '^gh_[0-9.]+_windows_amd64\.zip$'
$ghArchive = Join-Path $downloadRoot $ghAsset.name
Invoke-WebRequest -UseBasicParsing -Uri $ghAsset.browser_download_url -OutFile $ghArchive

if (Test-Path $ghRoot) {
    Remove-Item -Recurse -Force $ghRoot
}
New-Item -ItemType Directory -Force -Path $ghRoot | Out-Null
Expand-Archive -Force -Path $ghArchive -DestinationPath $ghRoot
$ghExe = Get-ChildItem -Recurse -File -Filter 'gh.exe' $ghRoot | Select-Object -First 1
if (-not $ghExe) {
    throw 'GitHub CLI archive did not contain gh.exe.'
}
$ghBin = $ghExe.DirectoryName

$gitCmd = Join-Path $gitRoot 'cmd'
$gitBin = Join-Path $gitRoot 'mingw64\bin'
$requiredPaths = @($gitCmd, $gitBin, $ghBin)
$userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
$pathParts = @($userPath -split ';' | Where-Object { $_ })
foreach ($requiredPath in $requiredPaths) {
    if ($pathParts -notcontains $requiredPath) {
        $pathParts += $requiredPath
    }
}
[Environment]::SetEnvironmentVariable('Path', ($pathParts -join ';'), 'User')
$env:Path = (($requiredPaths + @($env:Path)) -join ';')

& (Join-Path $gitCmd 'git.exe') lfs install

Write-Host ''
Write-Host 'Installed versions:'
& (Join-Path $gitCmd 'git.exe') --version
& (Join-Path $gitBin 'git-lfs.exe') version
& (Join-Path $ghBin 'gh.exe') --version
Write-Host "GH_BIN=$ghBin"
