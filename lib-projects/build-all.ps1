# Rebuilds all 17 BXTAuth library projects from lib-projects/ into ../examples/
$ErrorActionPreference = "Stop"
$projRoot = $PSScriptRoot
$libRoot  = Resolve-Path "$PSScriptRoot\..\examples"
$msbuild  = "C:\Program Files\Microsoft Visual Studio\2022\Community\MSBuild\Current\Bin\MSBuild.exe"

Write-Host "=== 1. Building C++ (x64 & Win32) ==="
& $msbuild "$projRoot\cpp\BXTAuth.vcxproj" /p:Configuration=Release /p:Platform=x64 /v:minimal
& $msbuild "$projRoot\cpp\BXTAuth.vcxproj" /p:Configuration=Release /p:Platform=Win32 /v:minimal
Copy-Item -Force "$projRoot\cpp\out\x64\BXTAuth.lib" "$libRoot\cpp\x64\BXTAuth.lib"
Copy-Item -Force "$projRoot\cpp\out\x86\BXTAuth.lib" "$libRoot\cpp\x86\BXTAuth.lib"

Write-Host "=== 2. Building C#, WPF, VB.NET ==="
dotnet build "$projRoot\csharp\BXTAuth.csproj" -c Release -o "$libRoot\csharp" --nologo -v q
dotnet build "$projRoot\wpf\BXTAuth.WPF.csproj" -c Release -o "$libRoot\wpf" --nologo -v q
dotnet build "$projRoot\vbnet\BXTAuth.VB.vbproj" -c Release -o "$libRoot\vbnet" --nologo -v q

Write-Host "=== 3. Syncing Unity ==="
Copy-Item -Force "$projRoot\unity\Runtime\BXTAuthAPI.cs" "$libRoot\unity\BXTAuthAPI.cs"
Copy-Item -Force "$projRoot\unity\Runtime\BXTAuthManager.cs" "$libRoot\unity\BXTAuthManager.cs"

Write-Host "=== 4. Building Java ==="
& "$projRoot\java\build.ps1" -OutDir "$libRoot\java"

Write-Host "=== 5. Building Rust ==="
Push-Location "$projRoot\rust"
cargo build --lib --quiet
Copy-Item -Force "target\debug\libbxtauth.rlib" "$libRoot\rust\libbxtauth.rlib"
Copy-Item -Force "src\lib.rs" "$libRoot\rust\src\lib.rs"
Pop-Location

Write-Host "=== 6. Verifying & Syncing Go ==="
Push-Location "$projRoot\go"
go build ./...
Copy-Item -Force "bxtauth.go" "$libRoot\go\bxtauth.go"
Pop-Location

Write-Host "=== 7. Building Python Wheel ==="
Push-Location "$projRoot\python"
python -m build --wheel --outdir "$libRoot\python\dist"
Copy-Item -Force "bxtauth\bxtauth.py" "$libRoot\python\bxtauth\bxtauth.py"
Pop-Location

Write-Host "=== 8. Building JS, TS, React, Vue ==="
Copy-Item -Force "$projRoot\javascript\src\bxtauth.js" "$libRoot\javascript\bxtauth.js"
foreach ($web in @("typescript","react","vue")) {
    Push-Location "$projRoot\$web"
    npx --yes -p typescript tsc --project tsconfig.json 2>&1 | Out-Null
    Copy-Item -Recurse -Force "dist\*" "$libRoot\$web\dist\"
    Copy-Item -Recurse -Force "src\*" "$libRoot\$web\src\"
    Pop-Location
}

Write-Host "=== 9. Syncing PHP, Ruby, Perl & Building Lua ==="
Copy-Item -Force "$projRoot\php\src\bxtauth.php" "$libRoot\php\bxtauth.php"
Copy-Item -Force "$projRoot\ruby\lib\bxtauth.rb" "$libRoot\ruby\bxtauth.rb"
Copy-Item -Force "$projRoot\perl\lib\BXTAuth.pm" "$libRoot\perl\BXTAuth.pm"
& "$projRoot\lua\build.ps1" -OutDir "$libRoot\lua"

Write-Host "=== ALL 17 LIBRARY PROJECTS BUILT SUCCESSFULLY ==="
