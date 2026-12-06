# BXTAuth Examples & Pre-Built Libraries (`examples/`)

All 17 client libraries below are pre-configured for **`https://bxthub.com/bxt-auth/api/1.2/`** with **Cloudflare DNS (`1.1.1.1` / `1.0.0.1`)** built inside every library, and each folder includes a ready-to-use usage example.

| Language | Folder | Built Library | Usage Example | Quick Build / Run |
|---|---|---|---|---|
| **C++ (x64 / x86)** | `examples/cpp/` | `x64/BXTAuth.lib`, `x86/BXTAuth.lib`, `include/` | `example.cpp` | `cl /EHsc /std:c++17 /MD /DCURL_STATICLIB /DSODIUM_STATIC /I"include\x64" example.cpp /link /LIBPATH:"x64" BXTAuth.lib libcurl.lib libsodium.lib ws2_32.lib crypt32.lib wldap32.lib normaliz.lib zlib.lib winhttp.lib advapi32.lib shell32.lib bcrypt.lib` |
| **C#** | `examples/csharp/` | `BXTAuth.dll` | `example/Program.cs` (`example.csproj`) | `dotnet run --project example/example.csproj` |
| **WPF** | `examples/wpf/` | `BXTAuth.WPF.dll` | `example/AuthExample.cs` (`example.csproj`) | `dotnet build example/example.csproj` |
| **VB.NET** | `examples/vbnet/` | `BXTAuth.VB.dll` | `example/Program.vb` (`example.vbproj`) | `dotnet run --project example/example.vbproj` |
| **Unity (C#)** | `examples/unity/` | `BXTAuthAPI.cs`, `BXTAuthManager.cs` | `example.cs` | Drop `BXTAuthAPI.cs` + `example.cs` into `Assets/Scripts/` |
| **Java** | `examples/java/` | `BXTAuth-all.jar`, `BXTAuth.jar` | `Example.java` | `javac -cp BXTAuth-all.jar Example.java && java -cp ".;BXTAuth-all.jar" Example` |
| **Rust** | `examples/rust/` | `libbxtauth.rlib`, `Cargo.toml`, `src/lib.rs` | `examples/usage.rs` | `cargo run --example usage` |
| **Go** | `examples/go/` | `go.mod`, `bxtauth.go` | `example/main.go` | `cd example && go run .` |
| **Python** | `examples/python/` | `dist/bxtauth-1.2.0-py3-none-any.whl`, `bxtauth/` | `example.py` | `pip install dist/bxtauth-1.2.0-py3-none-any.whl && python example.py` |
| **JavaScript** | `examples/javascript/` | `bxtauth.js`, `package.json` | `example.js` | `node example.js` |
| **TypeScript** | `examples/typescript/` | `dist/bxtauth.js`, `dist/bxtauth.d.ts`, `src/bxtauth.ts` | `example.ts` | `node example.ts` |
| **React** | `examples/react/` | `dist/bxtauth.js`, `dist/bxtauth.d.ts`, `src/bxtauth.ts` | `example.tsx` | Import `BXTAuth` from `./dist/bxtauth` in your React app |
| **Vue** | `examples/vue/` | `dist/bxtauth.js`, `dist/bxtauth.d.ts`, `src/bxtauth.ts` | `example.vue` | Import `BXTAuth` from `./dist/bxtauth` in your Vue 3 app |
| **PHP** | `examples/php/` | `bxtauth.php` | `example.php` | `php example.php` |
| **Ruby** | `examples/ruby/` | `bxtauth.rb` | `example.rb` | `ruby example.rb` |
| **Perl** | `examples/perl/` | `BXTAuth.pm` | `example.pl` | `perl -I. example.pl` |
| **Lua (FiveM / Roblox)** | `examples/lua/` | `bxtauth_fivem.lua` / `.luac`, `bxtauth_roblox.lua` / `.luac` | `example.lua` | `lua example.lua` (or add to FiveM/Roblox resource) |
