-- FiveM / Roblox Usage Example for lib/lua/
--
-- FiveM:
--   1. Place bxtauth_fivem.lua (or compiled bxtauth_fivem.luac) in your resource folder.
--   2. Set `name`, `ownerid`, and `Config.License` inside your resource config.
--   3. Add to fxmanifest.lua:
--        server_scripts { 'config.lua', 'bxtauth_fivem.lua' }
--
-- Roblox:
--   1. Place bxtauth_roblox.lua in your Roblox executor/script.
--   2. Set `Name`, `Ownerid`, and `License` at the top of the script.
--
-- Standalone Lua 5.4 DNS (1.1.1.1) + API 1.2 quick check example:

local API_URL = "https://bxthub.com/bxt-auth/api/1.2/"
local APP_NAME = "your_app_name"
local OWNER_ID = "your_owner_id"
local VERSION  = "1.0"

local function resolve_cloudflare_1111(host)
    local p = io.popen('curl.exe -sS -H "Accept: application/dns-json" "https://1.1.1.1/dns-query?name=' .. host .. '&type=A"', "r")
    local out = p:read("*a")
    p:close()
    return out:match('"type"%s*:%s*1[^}]-"data"%s*:%s*"([%d%.]+)"')
end

local ip = resolve_cloudflare_1111("bxthub.com")
print("Resolved bxthub.com via 1.1.1.1 -> " .. tostring(ip))

local resolve_flag = ip and (" --resolve bxthub.com:443:" .. ip) or ""
local cmd = 'curl.exe -sS -A "BXTAuth"' .. resolve_flag .. ' "' .. API_URL .. '?type=init&name=' .. APP_NAME .. '&ownerid=' .. OWNER_ID .. '&ver=' .. VERSION .. '"'
local p = io.popen(cmd, "r")
print("Init response: " .. (p:read("*a") or ""))
p:close()
