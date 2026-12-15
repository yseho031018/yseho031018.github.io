$ErrorActionPreference = "Stop"

$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$portfolioRoot = Split-Path -Parent $scriptDir
$htmlPath = Join-Path $scriptDir "portfolio_pdf.html"
$pdfFileName = "$([char]0xC724)$([char]0xC138)$([char]0xD638)_Backend_Portfolio_2026.pdf"
$tempPdf = Join-Path $scriptDir "_tmp_portfolio_build.pdf"
$rootPdf = Join-Path $portfolioRoot $pdfFileName
$publicPdf = Join-Path $portfolioRoot (Join-Path "public" $pdfFileName)
$tempProfile = Join-Path ([System.IO.Path]::GetTempPath()) ("agy_pdf_profile_" + [Guid]::NewGuid().ToString("N"))

$chromePaths = @(
  "C:\Program Files\Google\Chrome\Application\chrome.exe",
  "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
  "C:\Program Files\Microsoft\Edge\Application\msedge.exe",
  "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
)
$browser = $chromePaths | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) {
  throw "Chrome or Edge executable not found."
}

if (Test-Path $tempPdf) {
  Remove-Item -Path $tempPdf -Force
}
New-Item -ItemType Directory -Path $tempProfile -Force | Out-Null

$fileUri = "file:///" + ($htmlPath -replace "\\", "/")
Write-Output "Rendering 15-page A4 PDF via: $browser"

try {
  $argsList = @(
    "--headless=new",
    "--disable-gpu",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--allow-file-access-from-files",
    "--virtual-time-budget=10000",
    "--no-pdf-header-footer",
    "--user-data-dir=`"$tempProfile`"",
    "--print-to-pdf=`"$tempPdf`"",
    "`"$fileUri`""
  )

  $proc = Start-Process -FilePath $browser -ArgumentList $argsList -Wait -PassThru -NoNewWindow
  if ($proc.ExitCode -ne 0) {
    Write-Output "Browser exited with code $($proc.ExitCode)"
  }

  if (-not (Test-Path $tempPdf)) {
    throw "PDF output was not created at $tempPdf"
  }

  Copy-Item -Path $tempPdf -Destination $rootPdf -Force
  Copy-Item -Path $tempPdf -Destination $publicPdf -Force
  $sizeMB = [Math]::Round((Get-Item $rootPdf).Length / 1MB, 2)
  Write-Output "Generated: $rootPdf ($sizeMB MB)"
  Write-Output "Synced to: $publicPdf"
}
finally {
  if (Test-Path $tempPdf) {
    Remove-Item -Path $tempPdf -Force -ErrorAction SilentlyContinue
  }
  if (Test-Path $tempProfile) {
    Remove-Item -Path $tempProfile -Recurse -Force -ErrorAction SilentlyContinue
  }
}
