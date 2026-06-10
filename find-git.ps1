$paths = @(
    'C:\Program Files\Git\cmd\git.exe',
    'C:\Program Files (x86)\Git\cmd\git.exe',
    'C:\Users\USER\AppData\Local\Programs\Git\cmd\git.exe',
    'C:\Users\USER\scoop\shims\git.exe'
)
$found = $false
foreach ($p in $paths) {
    if (Test-Path $p) {
        Write-Host "FOUND: $p"
        $found = $true
    }
}
if (-not $found) {
    Write-Host "Git not found in common locations. Trying winget..."
    winget list git 2>&1 | Select-String -Pattern "git" -CaseSensitive:$false
}
