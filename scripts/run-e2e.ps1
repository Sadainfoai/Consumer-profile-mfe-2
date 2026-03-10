param(
  [int]$Port = 5173,
  [int]$WaitSeconds = 30
)

$ErrorActionPreference = 'Stop'

$proj = Split-Path -Parent $PSScriptRoot
$out = Join-Path $proj 'vite-e2e.log'
$err = Join-Path $proj 'vite-e2e.err.log'

Remove-Item $out,$err -ErrorAction SilentlyContinue

# Kill anything already listening on the port
$owners = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue |
  Select-Object -ExpandProperty OwningProcess -Unique

if ($owners) {
  foreach ($ownerPid in $owners) {
    try { Stop-Process -Id $ownerPid -Force -ErrorAction Stop } catch {}
  }
  Start-Sleep -Milliseconds 500
}

# Start Vite via node so we can redirect stdout/stderr
$viteProc = Start-Process -FilePath 'node' -ArgumentList @(
    '.\\node_modules\\vite\\bin\\vite.js',
    '--port',
    "$Port",
    '--strictPort'
  ) -WorkingDirectory $proj -RedirectStandardOutput $out -RedirectStandardError $err -PassThru

# Wait for port to open
$deadline = (Get-Date).AddSeconds($WaitSeconds)
$ready = $false
while ((Get-Date) -lt $deadline) {
  $tnc = Test-NetConnection -ComputerName 127.0.0.1 -Port $Port -WarningAction SilentlyContinue
  if ($tnc.TcpTestSucceeded) {
    $ready = $true
    break
  }
  Start-Sleep -Milliseconds 500
}

if (-not $ready) {
  Write-Host "Vite failed to open port $Port" -ForegroundColor Red
  if (Test-Path $err) {
    Write-Host '--- vite stderr ---'
    Get-Content $err -Tail 80
  }
  if (Test-Path $out) {
    Write-Host '--- vite stdout ---'
    Get-Content $out -Tail 80
  }
  try { Stop-Process -Id $viteProc.Id -Force -ErrorAction SilentlyContinue } catch {}
  exit 1
}

try {
  Push-Location $proj
  npm run test:e2e:headless
  $exitCode = $LASTEXITCODE
} finally {
  Pop-Location
  try { Stop-Process -Id $viteProc.Id -Force -ErrorAction SilentlyContinue } catch {}

  $owners = Get-NetTCPConnection -LocalPort $Port -State Listen -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique
  if ($owners) {
    foreach ($ownerPid in $owners) {
      try { Stop-Process -Id $ownerPid -Force -ErrorAction Stop } catch {}
    }
  }
}

exit $exitCode
