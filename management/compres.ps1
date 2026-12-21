
$InputFile = "public/docs/observa/assets/videos/product-walkthrough.mp4"
$OutputFile = "public/docs/observa/assets/videos/product-walkthrough-compressed.mp4"

if (!(Test-Path $InputFile)) {
    Write-Host "Input video not found: $InputFile" -ForegroundColor Red
    exit 1
}

if (!(Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
    Write-Host "FFmpeg is not installed or not in PATH." -ForegroundColor Red
    exit 1
}

Write-Host "Starting video compression..." -ForegroundColor Cyan

ffmpeg -i $InputFile `
    -vf "scale=-2:720" `
    -c:v libx264 `
    -preset medium `
    -crf 28 `
    -c:a aac `
    -b:a 96k `
    -movflags +faststart `
    $OutputFile

if ($LASTEXITCODE -eq 0) {
    $SizeMB = [math]::Round((Get-Item $OutputFile).Length / 1MB, 2)
    Write-Host "Compression completed!" -ForegroundColor Green
    Write-Host "Output: $OutputFile"
    Write-Host "File size: $SizeMB MB"
} else {
    Write-Host "Video compression failed." -ForegroundColor Red
    exit 1
}