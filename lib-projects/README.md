# BXTAuth Library Source Projects (`lib-projects/`)

Each folder here is a clean, standalone, buildable **library source project** for its language (no example UI/app clutter). All 17 projects include Cloudflare DNS (`1.1.1.1` / `1.0.0.1`), API 1.2 (`https://bxthub.com/bxt-auth/api/1.2/`), and automatic HWID support.

Run `.\build-all.ps1` to rebuild all libraries straight into `..\examples\`.

| # | Language | Project Folder | Project File | Output Artifact |
|---|---|---|---|---|
| 1 | **C++** | `lib-projects/cpp/` | `BXTAuth.vcxproj` (x64 & Win32 Static Library) | `out/x64/BXTAuth.lib`, `out/x86/BXTAuth.lib` |
| 2 | **C#** | `lib-projects/csharp/` | `BXTAuth.csproj` | `BXTAuth.dll` |
| 3 | **WPF** | `lib-projects/wpf/` | `BXTAuth.WPF.csproj` | `BXTAuth.WPF.dll` |
| 4 | **VB.NET** | `lib-projects/vbnet/` | `BXTAuth.VB.vbproj` | `BXTAuth.VB.dll` |
| 5 | **Unity** | `lib-projects/unity/` | `package.json` + `Runtime/BXTAuth.Runtime.asmdef` | Unity UPM Package |
| 6 | **Java** | `lib-projects/java/` | `pom.xml`, `build.gradle`, `build.ps1` | `BXTAuth.jar`, `BXTAuth-all.jar` |
| 7 | **Rust** | `lib-projects/rust/` | `Cargo.toml` (`crate-type = ["rlib"]`) | `libbxtauth.rlib` |
| 8 | **Go** | `lib-projects/go/` | `go.mod` (`module bxtauth`) | Go package module |
| 9 | **Python** | `lib-projects/python/` | `pyproject.toml` | `bxtauth-1.2.0-py3-none-any.whl` |
| 10 | **JavaScript** | `lib-projects/javascript/` | `package.json` | ESM npm package |
| 11 | **TypeScript** | `lib-projects/typescript/` | `package.json` + `tsconfig.json` | `dist/bxtauth.js` + `dist/bxtauth.d.ts` |
| 12 | **React** | `lib-projects/react/` | `package.json` + `tsconfig.json` | `dist/bxtauth.js` + `dist/bxtauth.d.ts` |
| 13 | **Vue** | `lib-projects/vue/` | `package.json` + `tsconfig.json` | `dist/bxtauth.js` + `dist/bxtauth.d.ts` |
| 14 | **PHP** | `lib-projects/php/` | `composer.json` | Composer library (`bxthub/bxtauth`) |
| 15 | **Ruby** | `lib-projects/ruby/` | `bxtauth.gemspec` | `bxtauth-1.2.0.gem` |
| 16 | **Perl** | `lib-projects/perl/` | `Makefile.PL` | CPAN distribution (`BXTAuth`) |
| 17 | **Lua** | `lib-projects/lua/` | `build.ps1` | `bxtauth_fivem.luac`, `bxtauth_roblox.luac` |
