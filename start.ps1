$env:PATH = "C:\Program Files\nodejs;$env:PATH"
Set-Location $PSScriptRoot
Write-Host "Starting GGWT dev server..." -ForegroundColor Cyan
npm run dev
