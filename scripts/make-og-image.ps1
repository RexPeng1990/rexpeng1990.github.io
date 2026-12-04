# 產生分享預覽圖 public/og-zh.png、public/og-en.png（1200×630）。
# 用 Windows 內建的 Microsoft Edge 無頭模式打開 scripts/og-image.html 截圖，不用另裝工具。
# Edge 會從 Google Fonts 載入網站字型，所以執行時要能連上網路。
# 圖上的名字與那句話直接從 src/data/site.ts 讀出；產完把用到的文字與圖檔雜湊寫進
# src/data/og-image.json，建置時 Base.astro 會比對，site.ts 改了卻沒重產圖就會建置失敗。
param(
  # Edge 暫存設定檔的位置；預設放在 repo 內不進版控的 .cache/，不碰你平常用的 Edge 設定
  [string]$ProfileDir = (Join-Path (Split-Path $PSScriptRoot -Parent) '.cache\og-image-edge')
)
$ErrorActionPreference = 'Stop'

$edge = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw '找不到 Microsoft Edge（msedge.exe），無法產生分享圖。' }

$root = Split-Path $PSScriptRoot -Parent
$html = Join-Path $PSScriptRoot 'og-image.html'
$page = ([Uri]$html).AbsoluteUri

# 從 src/data/site.ts 讀出名字與 ui.shareLine；只支援單引號、沒有跳脫字元的字串，讀不到就停
$siteText = Get-Content (Join-Path $root 'src\data\site.ts') -Raw -Encoding UTF8
$name = [regex]::Match($siteText, "(?s)export const profile = \{.*?\bname:\s*'([^'\\]*)'").Groups[1].Value
if (-not $name) { throw '在 src/data/site.ts 找不到 profile.name。' }
$block = [regex]::Match($siteText, '(?s)\bshareLine:\s*\{(.*?)\}').Groups[1].Value
$lines = @{}
foreach ($lang in 'zh', 'en') {
  $lines[$lang] = [regex]::Match($block, "\b$lang`:\s*'([^'\\]*)'").Groups[1].Value
  if (-not $lines[$lang]) { throw "在 src/data/site.ts 找不到 ui.shareLine.$lang。" }
}

$stamp = [ordered]@{ name = $name }
foreach ($lang in 'zh', 'en') {
  $out = Join-Path $root "public\og-$lang.png"
  if (Test-Path $out) { Remove-Item $out }
  # msedge.exe 是視窗程式，要用 Start-Process -Wait 才會等它截完圖
  $edgeArgs = @(
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--window-size=1200,630', '--virtual-time-budget=10000',
    "--user-data-dir=`"$ProfileDir`"", "--screenshot=`"$out`"",
    "`"$page`?lang=$lang&name=$([Uri]::EscapeDataString($name))&line=$([Uri]::EscapeDataString($lines[$lang]))`""
  )
  Start-Process -FilePath $edge -ArgumentList $edgeArgs -Wait -WindowStyle Hidden
  if (-not (Test-Path $out)) { throw "Edge 沒有產生 $out。" }

  # 確認尺寸正確，避免把截錯的圖放上網站
  Add-Type -AssemblyName System.Drawing
  $img = [System.Drawing.Image]::FromFile($out)
  try {
    if ($img.Width -ne 1200 -or $img.Height -ne 630) {
      throw "$out 是 $($img.Width)×$($img.Height)，應該是 1200×630。"
    }
    # 產生器在字型沒載入時不會畫圖，左上角就不是網站的紙色
    $corner = $img.GetPixel(5, 5)
    if ($corner.R -ne 0xee -or $corner.G -ne 0xf1 -or $corner.B -ne 0xf3) {
      throw "$out 不是正常的分享圖（多半是字型沒有載入），請確認能連上 Google Fonts 後重試。"
    }
  } finally { $img.Dispose() }
  $stamp[$lang] = [ordered]@{
    line = $lines[$lang]
    hash = (Get-FileHash $out -Algorithm SHA256).Hash.Substring(0, 12).ToLower()
  }
  Write-Host "已產生 $out（1200×630）"
}

# 記下這次產圖用的文字與雜湊；Base.astro 用文字比對 site.ts，用雜湊當圖片網址的版本參數
$stampPath = Join-Path $root 'src\data\og-image.json'
[IO.File]::WriteAllText($stampPath, ($stamp | ConvertTo-Json -Compress) + "`n", (New-Object Text.UTF8Encoding $false))
Write-Host "已更新 $stampPath"
