param([string]$OutDir = "dist")
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$luac = (Get-Command luac -ErrorAction SilentlyContinue).Source
if (-not $luac) { $luac = "$env:LOCALAPPDATA\Programs\Lua\bin\luac.exe" }
& $luac -o "$OutDir\bxtauth_fivem.luac" "$PSScriptRoot\src\bxtauth_fivem.lua"
& $luac -o "$OutDir\bxtauth_roblox.luac" "$PSScriptRoot\src\bxtauth_roblox.lua"
Copy-Item -Force "$PSScriptRoot\src\*.lua" "$OutDir\"
Write-Host "Built Lua libraries into $OutDir"