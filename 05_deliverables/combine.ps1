# Build the report body + PoC pack to TEMP files, then merge them into the single deliverable.
# Writing the body/pack to temp names avoids EBUSY when the final deck is open in PowerPoint;
# the final SaveAs is done by PowerPoint's own COM, which can overwrite the open file.
$dir   = "D:\mobile-banking-security\05_deliverables"
$final = Join-Path $dir "Mobile_Banking_Security_Report.pptx"
$body  = Join-Path $dir "_body_tmp.pptx"
$pack  = Join-Path $dir "_pack_tmp.pptx"

Push-Location $dir
& node build_deck.js     $body | Write-Host
& node build_poc_deck.js $pack | Write-Host
Pop-Location

$ppt = New-Object -ComObject PowerPoint.Application
try {
  $pr = $ppt.Presentations.Open($body, $false, $false, $false)   # editable, windowless
  $b  = $pr.Slides.Count
  $pr.Slides.InsertFromFile($pack, $pr.Slides.Count) | Out-Null   # append annex at the end
  $a  = $pr.Slides.Count
  $pr.SaveAs($final, 24)                                          # 24 = ppSaveAsOpenXMLPresentation
  $pr.Close()
  Write-Host "Merged: $b report slides + $($a-$b) annex slides = $a total -> $final"
} finally { $ppt.Quit() }

Remove-Item $body, $pack -Force -ErrorAction SilentlyContinue
Write-Host "Single deliverable: $final"
