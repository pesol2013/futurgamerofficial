# Genera l'immagine di anteprima social (og-image.png) e le icone PNG.
# Uso (PowerShell, dalla cartella del sito):  powershell -ExecutionPolicy Bypass -File tools\genera-immagini.ps1
# Quando arriva il logo ufficiale si potrà sostituire og-image.png con una versione che lo contiene.
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $root "assets\img"

function New-Og {
  $w = 1200; $h = 630
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAliasGridFit'
  $g.Clear([System.Drawing.Color]::FromArgb(5,3,10))
  # aloni viola
  foreach ($a in @(@(900,-120,900,'123,47,247',120), @(-200,300,800,'192,75,255',80), @(350,520,700,'123,47,247',90))) {
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddEllipse($a[0]-$a[2]/2+300, $a[1]-$a[2]/2+200, $a[2], $a[2]*0.7)
    $br = New-Object System.Drawing.Drawing2D.PathGradientBrush $path
    $c = $a[3].Split(',')
    $br.CenterColor = [System.Drawing.Color]::FromArgb($a[4], [int]$c[0], [int]$c[1], [int]$c[2])
    $br.SurroundColors = @([System.Drawing.Color]::FromArgb(0, [int]$c[0], [int]$c[1], [int]$c[2]))
    $g.FillPath($br, $path)
  }
  # griglia
  $pen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(22,192,75,255)), 1
  for ($x=0; $x -lt $w; $x+=48) { $g.DrawLine($pen, $x, 0, $x, $h) }
  for ($y=0; $y -lt $h; $y+=48) { $g.DrawLine($pen, 0, $y, $w, $y) }
  # stelle
  $rnd = New-Object System.Random 7
  for ($i=0; $i -lt 140; $i++) {
    $s = $rnd.NextDouble()*2.4+0.6
    $col = if ($rnd.NextDouble() -lt 0.35) { [System.Drawing.Color]::FromArgb(200,192,75,255) } else { [System.Drawing.Color]::FromArgb(170,230,232,240) }
    $g.FillEllipse((New-Object System.Drawing.SolidBrush $col), $rnd.Next(0,$w), $rnd.Next(0,$h), $s, $s)
  }
  $fmt = New-Object System.Drawing.StringFormat; $fmt.Alignment = 'Center'
  $font1 = New-Object System.Drawing.Font 'Bahnschrift', 88, ([System.Drawing.FontStyle]::Bold)
  $font2 = New-Object System.Drawing.Font 'Bahnschrift', 50, ([System.Drawing.FontStyle]::Bold)
  $font3 = New-Object System.Drawing.Font 'Segoe UI', 26
  $rect1 = New-Object System.Drawing.RectangleF 0, 190, $w, 130
  # bagliore del titolo
  for ($k=6; $k -ge 2; $k-=2) {
    $glow = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(40,192,75,255))
    foreach ($d in @(@(-$k,0),@($k,0),@(0,-$k),@(0,$k))) {
      $g.DrawString('FuturGamerOfficial', $font1, $glow, (New-Object System.Drawing.RectangleF ($d[0]), (190+$d[1]), $w, 130), $fmt)
    }
  }
  $silver = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect1, ([System.Drawing.Color]::White), ([System.Drawing.Color]::FromArgb(185,189,205)), 90
  $g.DrawString('FuturGamerOfficial', $font1, $silver, $rect1, $fmt)
  $neon = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(226,155,255))
  $g.DrawString('STA PER RITORNARE!', $font2, $neon, (New-Object System.Drawing.RectangleF 0, 330, $w, 80), $fmt)
  $grey = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(201,204,214))
  $g.DrawString(('Twitch  {0}  TikTok  {0}  Discord' -f [char]0xB7), $font3, $grey, (New-Object System.Drawing.RectangleF 0, 440, $w, 50), $fmt)
  # linea luminosa
  $lg = New-Object System.Drawing.Drawing2D.LinearGradientBrush (New-Object System.Drawing.Rectangle 300, 420, 600, 3), ([System.Drawing.Color]::FromArgb(0,192,75,255)), ([System.Drawing.Color]::FromArgb(255,192,75,255)), 0
  $blend = New-Object System.Drawing.Drawing2D.Blend; $blend.Factors = @(0,1,0); $blend.Positions = @(0,0.5,1); $lg.Blend = $blend
  $g.FillRectangle($lg, 300, 420, 600, 3)
  $g.Dispose()
  $bmp.Save((Join-Path $out "social\og-image.png"), [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

function New-Icon($size, $file) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'; $g.TextRenderingHint = 'AntiAlias'
  $r = New-Object System.Drawing.Rectangle 0, 0, $size, $size
  $br = New-Object System.Drawing.Drawing2D.LinearGradientBrush $r, ([System.Drawing.Color]::FromArgb(123,47,247)), ([System.Drawing.Color]::FromArgb(20,8,40)), 45
  $g.FillRectangle($br, $r)
  $fmt = New-Object System.Drawing.StringFormat; $fmt.Alignment = 'Center'; $fmt.LineAlignment = 'Center'
  $font = New-Object System.Drawing.Font 'Bahnschrift', ([single]($size*0.42)), ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
  $g.DrawString('FG', $font, [System.Drawing.Brushes]::White, (New-Object System.Drawing.RectangleF 0, 0, $size, $size), $fmt)
  $g.Dispose()
  $bmp.Save((Join-Path $out $file), [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

New-Og
New-Icon 32 "favicon-32.png"
New-Icon 180 "apple-touch-icon.png"
New-Icon 512 "icon-512.png"
"Immagini generate in $out"
