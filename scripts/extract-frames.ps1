# ARES Mobile Image Sequences Extractor (PowerShell)
# Extracts 72 optimized WebP frames per clip into /public/seq/clip-$i/frame-*.webp

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent $ScriptDir
$VideoDir = Join-Path $ProjectRoot "public\video"
$SeqDir = Join-Path $ProjectRoot "public\seq"

for ($i = 1; $i -le 5; $i++) {
    $in = Join-Path $VideoDir "clip-$i.mp4"
    if (-not (Test-Path $in)) {
        $in = Join-Path $VideoDir "clip-$i-raw.mp4"
    }
    $outDir = Join-Path $SeqDir "clip-$i"

    if (Test-Path $in) {
        Write-Host "Extracting frames for Clip $i into $outDir..."
        if (-not (Test-Path $outDir)) {
            New-Item -ItemType Directory -Path $outDir -Force | Out-Null
        }
        # 72 frames across 8s video => 9 fps
        & ffmpeg -y -i $in -vf "fps=9,scale=960:-1" -c:v libwebp -quality 80 "$outDir\frame-%03d.webp"
    } else {
        Write-Warning "Source video not found: $in"
    }
}

Write-Host "Frame sequence extraction finished."
