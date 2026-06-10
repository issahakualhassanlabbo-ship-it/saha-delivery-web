$gitPortableDir = "C:\Users\USER\AppData\Local\GitPortable"
$portableExe    = "$gitPortableDir\PortableGit.exe"

# Self-extract the portable archive silently
Write-Host "Extracting Git Portable..."
Start-Process -FilePath $portableExe -ArgumentList "-y -gm2" -WorkingDirectory $gitPortableDir -Wait -NoNewWindow

# Find git.exe after extraction
$gitExe = Get-ChildItem -Path $gitPortableDir -Filter "git.exe" -Recurse -ErrorAction SilentlyContinue |
          Select-Object -First 1 -ExpandProperty FullName

if (-not $gitExe) {
    Write-Error "git.exe not found after extraction. Listing directory:"
    Get-ChildItem $gitPortableDir -Recurse | Select-Object FullName
    exit 1
}

Write-Host "Found git at: $gitExe"

$env:GIT_EXEC_PATH = Split-Path $gitExe -Parent
$env:PATH = "$($env:GIT_EXEC_PATH);$env:PATH"

Set-Location "C:\Users\USER\saha-delivery-web"

# 1. Configure identity
Write-Host "`n--- Configuring git identity ---"
& "$gitExe" config --global user.name  "SAHA Delivery"
& "$gitExe" config --global user.email "sahacompanylimited58@gmail.com"

# 2. Init
Write-Host "`n--- Initializing repository ---"
& "$gitExe" init

# 3. Remove existing origin if any
$remotes = & "$gitExe" remote 2>&1
if ("$remotes" -match "origin") {
    Write-Host "Removing old origin..."
    & "$gitExe" remote remove origin
}

# 4. Add remote
Write-Host "`n--- Adding remote origin ---"
& "$gitExe" remote add origin "https://github.com/issahakualhassanlabbo-ship-it/saha-delivery-web.git"

# 5. Stage all
Write-Host "`n--- Staging files ---"
& "$gitExe" add .

# 6. Commit
Write-Host "`n--- Creating commit ---"
& "$gitExe" commit -m "Initial commit: Completed Phase 1 launch version for SAHA Delivery"

# 7. Branch rename
Write-Host "`n--- Setting branch to main ---"
& "$gitExe" branch -M main

# 8. Push
Write-Host "`n--- Pushing to GitHub (may prompt for credentials) ---"
& "$gitExe" push -u origin main

Write-Host "`n=== DONE ==="
