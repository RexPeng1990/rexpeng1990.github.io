# 產生首頁專案列的縮圖（480×300）：中文畫面存成 public/thumbs/<slug>.jpg，
# 英文畫面存成 public/thumbs/en/<slug>.jpg，讓英文首頁顯示英文的展示畫面。
# 做法：先建置網站，用 scripts/serve-dist.mjs 暫時把 dist/ 開在本機（不佔用 astro preview），
# 用 Windows 內建的 Edge 無頭模式以 ?thumb 打開每個專案的中英文詳細頁（只顯示展示視窗），
# 截 1280×800 再縮小存成 JPEG，最後關掉暫時的伺服器。
# 不用另裝工具。展示內容改版後重跑一次，再 npm run build 讓縮圖進到網站。
param(
  [int]$Port = 4499,
  # Edge 暫存設定檔放在 repo 內不進版控的 .cache/，不碰平常用的 Edge 設定
  [string]$ProfileDir = (Join-Path (Split-Path $PSScriptRoot -Parent) '.cache\edge-thumbs')
)
$ErrorActionPreference = 'Stop'

$root = Split-Path $PSScriptRoot -Parent
$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw '找不到 Microsoft Edge（msedge.exe），無法產生縮圖。' }

# 專案清單直接從 src/data/projects.ts 讀 slug，新增專案不必改這支腳本
$projects = Get-Content (Join-Path $root 'src\data\projects.ts') -Raw -Encoding UTF8
$slugs = [regex]::Matches($projects, "slug:\s*'([a-z0-9-]+)'") | ForEach-Object { $_.Groups[1].Value }
if (-not $slugs) { throw '在 src/data/projects.ts 找不到任何 slug。' }

Push-Location $root
try {
  # 建置失敗時把建置的輸出印出來，才看得到原因
  $buildOut = & npm run build 2>&1
  if ($LASTEXITCODE -ne 0) {
    $buildOut | Select-Object -Last 30 | ForEach-Object { Write-Host $_ }
    throw 'npm run build 失敗（原因在上面的輸出），先修好建置再產生縮圖。'
  }

  $log = Join-Path $ProfileDir 'preview.log'
  New-Item -ItemType Directory -Force $ProfileDir | Out-Null
  $preview = Start-Process -FilePath 'node' -ArgumentList @('scripts/serve-dist.mjs', "$Port") `
    -WorkingDirectory $root -PassThru -WindowStyle Hidden -RedirectStandardOutput $log -RedirectStandardError "$log.err"
  try {
    # 等暫時的伺服器可以連線，最多 30 秒
    $ready = $false
    for ($i = 0; $i -lt 60 -and -not $ready; $i++) {
      Start-Sleep -Milliseconds 500
      # 還沒啟動時連線會失敗，等一下再試
      try { Invoke-WebRequest "http://127.0.0.1:$Port/" -UseBasicParsing -TimeoutSec 2 | Out-Null; $ready = $true } catch { }
    }
    if (-not $ready) { throw "暫時的伺服器 http://127.0.0.1:$Port 沒有啟動，請看 $log 與 $log.err（例如連接埠被占用時可改用 -Port）。" }

    # 每種語言對應的網址前綴與輸出資料夾；中文維持原本的 public/thumbs/
    $langs = @(
      @{ Name = 'zh'; UrlPrefix = '';    OutDir = Join-Path $root 'public\thumbs';    Rel = 'public/thumbs' },
      @{ Name = 'en'; UrlPrefix = '/en'; OutDir = Join-Path $root 'public\thumbs\en'; Rel = 'public/thumbs/en' }
    )
    foreach ($l in $langs) { New-Item -ItemType Directory -Force $l.OutDir | Out-Null }
    Add-Type -AssemblyName System.Drawing
    $jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
    $quality = New-Object System.Drawing.Imaging.EncoderParameters 1
    $quality.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 82L

    # 每個專案的中、英文頁各截一張
    $jobs = foreach ($l in $langs) { foreach ($s in $slugs) { @{ Lang = $l; Slug = $s } } }
    foreach ($job in $jobs) {
      $l = $job.Lang; $slug = $job.Slug
      $shot = Join-Path $ProfileDir "$($l.Name)-$slug.png"
      if (Test-Path $shot) { Remove-Item $shot }
      $edgeArgs = @(
        '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
        '--window-size=1280,800', '--virtual-time-budget=6000',
        "--user-data-dir=`"$ProfileDir`"", "--screenshot=`"$shot`"", "`"http://127.0.0.1:$Port$($l.UrlPrefix)/projects/$slug/?thumb`""
      )
      # Edge 卡住時最多等 60 秒，超過就關掉並停止，不讓腳本一直掛著
      $edgeProc = Start-Process -FilePath $edge -ArgumentList $edgeArgs -PassThru -WindowStyle Hidden
      if (-not $edgeProc.WaitForExit(60000)) {
        & taskkill /PID $edgeProc.Id /T /F | Out-Null
        throw "Edge 截 $($l.Name) $slug 超過 60 秒沒有完成，已關閉。"
      }
      if (-not (Test-Path $shot)) { throw "Edge 沒有截到 $($l.Name) $slug 的畫面。" }

      $src = [System.Drawing.Image]::FromFile($shot)
      try {
        $dst = New-Object System.Drawing.Bitmap 480, 300
        $g = [System.Drawing.Graphics]::FromImage($dst)
        try {
          $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
          $g.DrawImage($src, 0, 0, 480, 300)
        } finally { $g.Dispose() }
        $out = Join-Path $l.OutDir "$slug.jpg"
        $dst.Save($out, $jpeg, $quality)
        $dst.Dispose()
      } finally { $src.Dispose() }
      Write-Host "已產生 $($l.Rel)/$slug.jpg"
    }
  } finally {
    # 關掉暫時的伺服器；已經自己結束的話就不用關
    if (-not $preview.HasExited) {
      & taskkill /PID $preview.Id /T /F | Out-Null
      if ($LASTEXITCODE -ne 0) { Write-Warning "關不掉暫時的伺服器（PID $($preview.Id)），請手動結束。" }
    }
  }
} finally {
  Pop-Location
}
Write-Host '完成。再執行 npm run build，縮圖才會進到網站。'
