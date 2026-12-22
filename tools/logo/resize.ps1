# resize.ps1 <folder with logo-full.png and icon-full.png> <game folder>
param($S, $O) Add-Type -AssemblyName System.Drawing
function Save-Resized($src, $rect, $w, $h, $out) { $i = [Drawing.Image]::FromFile($src); $b = New-Object Drawing.Bitmap $w, $h; $g = [Drawing.Graphics]::FromImage($b); $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'; $g.DrawImage($i, (New-Object Drawing.Rectangle 0, 0, $w, $h), $rect, 'Pixel'); $b.Save($out, [Drawing.Imaging.ImageFormat]::Png); $g.Dispose(); $b.Dispose(); $i.Dispose() }
Save-Resized "$S\logo-full.png" (New-Object Drawing.Rectangle 125, 29, 1404, 874) 1200 747 "$O\logo.png"
$a = New-Object Drawing.Rectangle 0, 0, 1024, 1024; Save-Resized "$S\icon-full.png" $a 512 512 "$O\icon-512.png"; Save-Resized "$S\icon-full.png" $a 192 192 "$O\icon-192.png"
