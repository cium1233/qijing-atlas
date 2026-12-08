# 下载精选原型 GLB 到 public/models/<arch>.glb
$ErrorActionPreference = 'Stop'
$root = 'C:\Users\CIUM\Desktop\栖境'
$dest = Join-Path $root 'public\models'
New-Item -ItemType Directory -Force -Path $dest | Out-Null

# arch => @{ pkg = 包名; file = 源文件名 }
$map = [ordered]@{
  lion    = @{ pkg='pengcut-models-3'; file='lion-base.glb' }
  cat     = @{ pkg='pengcut-models-1'; file='cat-base.glb' }
  bear    = @{ pkg='pengcut-models-1'; file='bear-base.glb' }
  elephant= @{ pkg='pengcut-models-2'; file='elephant-base.glb' }
  wolf    = @{ pkg='pengcut-models-5'; file='wolf-base.glb' }
  deer    = @{ pkg='pengcut-models-2'; file='deer-base.glb' }
  goat    = @{ pkg='pengcut-models-2'; file='goat-base.glb' }
  cow     = @{ pkg='pengcut-models-1'; file='cow-base.glb' }
  donkey  = @{ pkg='pengcut-models-2'; file='donkey-base.glb' }
  owl     = @{ pkg='pengcut-models-3'; file='owl-base.glb' }
  pigeon  = @{ pkg='pengcut-models-3'; file='pigeon-base.glb' }
  duck    = @{ pkg='pengcut-models-2'; file='duck-base.glb' }
  chicken = @{ pkg='pengcut-models-1'; file='chicken-base.glb' }
  crow    = @{ pkg='pengcut-models-1'; file='crow-base.glb' }
  dolphin = @{ pkg='pengcut-models-2'; file='dolphin-base.glb' }
  fish    = @{ pkg='pengcut-models-4'; file='reef-fish-base.glb' }
  shark   = @{ pkg='pengcut-models-4'; file='reef-shark-base.glb' }
  eel     = @{ pkg='pengcut-models-3'; file='moray-eel-base.glb' }
  turtle  = @{ pkg='pengcut-models-4'; file='sea-turtle-base.glb' }
  croc    = @{ pkg='pengcut-models-1'; file='crocodile-base.glb' }
  frog    = @{ pkg='pengcut-models-2'; file='frog-base.glb' }
}

$rows = @()
foreach ($arch in $map.Keys) {
  $src = $map[$arch]
  $url = "https://unpkg.com/$($src.pkg)/glb/$($src.file)"
  $out = Join-Path $dest "$arch.glb"
  try {
    Invoke-WebRequest $url -UseBasicParsing -TimeoutSec 30 -OutFile $out
    $b = [IO.File]::ReadAllBytes($out)
    $magic = [Text.Encoding]::ASCII.GetString($b[0..3])
    $rows += [pscustomobject]@{ arch=$arch; kb=[math]::Round($b.Length/1kb,1); magic=$magic }
  } catch {
    $rows += [pscustomobject]@{ arch=$arch; kb=-1; magic='FAIL' }
  }
}
$rows | Sort-Object arch | Format-Table -AutoSize
"total KB: $([math]::Round(($rows | Measure-Object kb -Sum).Sum,1))"
