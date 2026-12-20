# Grand Forge: one-step Docker Desktop setup for Windows.
#
# Open PowerShell (normal, not admin) and run:
#   irm https://raw.githubusercontent.com/creeperx11/dnd-forge/main/deploy/setup-windows.ps1 | iex
#
# What it does (run it again any time; it skips what is already done):
#   1. Installs Docker Desktop with its program and data on D: (asks for admin once,
#      then you restart the PC and run the same command again).
#   2. Starts Docker Desktop and waits for it.
#   3. Downloads the latest forge to D:\dnd-forge-main (keeps your deploy\.env settings).
#   4. Builds and starts the forge container and opens http://localhost:8080.

function Start-GrandForge {
    $ErrorActionPreference = 'Stop'
    $ProgressPreference = 'SilentlyContinue'   # makes downloads much faster
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

    function Say($t) { Write-Host "`n== $t" -ForegroundColor Yellow }
    function Test-Docker {
        try { docker info *> $null; return ($LASTEXITCODE -eq 0) } catch { return $false }
    }

    $base = if (Test-Path 'D:\') { 'D:\' } else { $env:USERPROFILE }
    $forge = Join-Path $base 'dnd-forge-main'
    $dockerRoot = Join-Path $base 'Docker'
    $dockerExes = @(
        (Join-Path $dockerRoot 'DockerDesktop\Docker Desktop.exe'),
        (Join-Path $env:ProgramFiles 'Docker\Docker\Docker Desktop.exe')
    )
    if ($base -ne 'D:\') { Write-Host "No D: drive found, using $base instead." -ForegroundColor Cyan }

    # 1. Install Docker Desktop if it isn't there.
    $exe = $dockerExes | Where-Object { Test-Path $_ } | Select-Object -First 1
    if (-not $exe -and -not (Get-Command docker -ErrorAction SilentlyContinue)) {
        Say 'Downloading Docker Desktop (about 600 MB, this takes a few minutes)...'
        $inst = Join-Path $env:TEMP 'DockerDesktopInstaller.exe'
        Invoke-WebRequest 'https://desktop.docker.com/win/main/amd64/Docker%20Desktop%20Installer.exe' -OutFile $inst -UseBasicParsing
        Say "Installing Docker Desktop to $dockerRoot. Click YES on the Windows prompt."
        $installArgs = @('install', '--quiet', '--accept-license',
                  "--installation-dir=`"$(Join-Path $dockerRoot 'DockerDesktop')`"",
                  "--wsl-default-data-root=`"$(Join-Path $dockerRoot 'wsl')`"")
        $p = Start-Process $inst -Verb RunAs -Wait -PassThru -ArgumentList $installArgs
        if ($p.ExitCode -ne 0) { throw "The Docker Desktop installer stopped with code $($p.ExitCode)." }
        Write-Host "`nDocker Desktop is installed." -ForegroundColor Green
        Write-Host 'RESTART your PC now, then run the same command again to finish.' -ForegroundColor Green
        return
    }

    # Make the docker command work in this window even right after installing.
    if ($exe -and -not (Get-Command docker -ErrorAction SilentlyContinue)) {
        $env:Path = (Join-Path (Split-Path $exe) 'resources\bin') + ';' + $env:Path
    }

    # 2. Start Docker Desktop and wait for it.
    if (-not (Test-Docker)) {
        Say 'Starting Docker Desktop (accept its terms window if one appears)...'
        if ($exe) { Start-Process $exe }
        for ($i = 0; $i -lt 60 -and -not (Test-Docker); $i++) { Start-Sleep -Seconds 5 }
        if (-not (Test-Docker)) {
            throw "Docker didn't start within 5 minutes. Open Docker Desktop, wait until it says 'Engine running', then run this command again. If it mentions WSL, run 'wsl --update' first."
        }
    }
    Write-Host 'Docker is running.' -ForegroundColor Green

    # 3. Download the latest forge (your deploy\.env is kept: it isn't in the download).
    Say "Downloading the latest forge to $forge..."
    $zip = Join-Path $env:TEMP 'dnd-forge.zip'
    $tmp = Join-Path $env:TEMP 'dnd-forge-unzip'
    Invoke-WebRequest 'https://github.com/creeperx11/dnd-forge/archive/refs/heads/main.zip' -OutFile $zip -UseBasicParsing
    if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }
    Expand-Archive $zip $tmp -Force
    New-Item -ItemType Directory -Force -Path $forge | Out-Null
    Copy-Item (Join-Path $tmp 'dnd-forge-main\*') $forge -Recurse -Force
    Remove-Item $tmp, $zip -Recurse -Force

    # 4. Build and start the forge.
    Say 'Building and starting the forge (the first time downloads nginx)...'
    Push-Location (Join-Path $forge 'deploy')
    try {
        docker compose up -d --build
        if ($LASTEXITCODE -ne 0) { throw "'docker compose up' failed: see the messages above." }
    } finally { Pop-Location }

    for ($i = 0; $i -lt 20; $i++) {
        try { if ((Invoke-WebRequest 'http://localhost:8080/healthz' -UseBasicParsing -TimeoutSec 3).StatusCode -eq 200) { break } } catch {}
        Start-Sleep -Seconds 2
    }
    Write-Host "`nThe forge is running!" -ForegroundColor Green
    Write-Host '  Player page: http://localhost:8080'
    Write-Host '  DM page:     http://localhost:8080/GrandForge.html'
    Write-Host "  Files:       $forge"
    Write-Host '  Stop/start it from the Containers tab in Docker Desktop.'
    Start-Process 'http://localhost:8080'
}

try { Start-GrandForge } catch { Write-Host "`n$($_.Exception.Message)" -ForegroundColor Red }
