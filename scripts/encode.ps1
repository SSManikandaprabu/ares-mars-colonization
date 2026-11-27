# ARES Video Re-encoding Script (PowerShell)
# - H.264 MP4 with keyframe every 6 frames (-g 6) and faststart for instantaneous seeking
# - WebM VP9 with matching keyframe interval
# - High-res poster frame at t=0.5s

$ErrorActionPreference = "Stop"
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent $ScriptDir
$VideoDir = Join-Path $ProjectRoot "public\video"

if (-not (Test-Path $VideoDir)) {
    New-Item -ItemType Directory -Path $VideoDir -Force | Out-Null
}

for ($i = 1; $i -le 5; $i++) {
    $raw = Join-Path $VideoDir "clip-$i-raw.mp4"
    $outMp4 = Join-Path $VideoDir "clip-$i.mp4"
    $outWebm = Join-Path $VideoDir "clip-$i.webm"
    $poster = Join-Path $VideoDir "clip-$i-poster.jpg"

    if (Test-Path $raw) {
        Write-Host "Encoding Clip $i (H.264 + WebM + Poster)..."
        # MP4 H.264 - keyframe every 6 frames for instant seeking
        & ffmpeg -y -i $raw -c:v libx264 -crf 23 -preset medium -g 6 -keyint_min 6 -sc_threshold 0 -an -movflags +faststart $outMp4
        # Poster frame
        & ffmpeg -y -ss 00:00:00.500 -i $raw -vframes 1 -q:v 2 $poster
        # WebM VP9
        & ffmpeg -y -i $raw -c:v libvpx-vp9 -crf 30 -b:v 0 -g 6 -keyint_min 6 -an $outWebm
    } else {
        Write-Warning "Raw file not found: $raw"
    }
}

Write-Host "Video encoding finished successfully."
