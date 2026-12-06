<div align="center">

# 🔐 BXT Auth — Official Client Libraries & Examples

**Multi-language authentication & licensing SDKs for [BXT Auth](https://bxthub.com/bxt-auth/)**  
Pre-configured for **`https://bxthub.com/bxt-auth/api/1.2/`** with built-in **Cloudflare DNS (`1.1.1.1` / `1.0.0.1`)** failover & automatic **HWID** detection.

[![Languages](https://img.shields.io/badge/Languages-17-6366F1?style=for-the-badge)](./examples)
[![API](https://img.shields.io/badge/BXT%20Auth%20API-v1.2-10B981?style=for-the-badge)](https://bxthub.com/bxt-auth/)
[![DNS](https://img.shields.io/badge/Cloudflare%20DNS-1.1.1.1%20%2F%201.0.0.1-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://1.1.1.1)
[![License](https://img.shields.io/badge/License-MIT-0EA5E9?style=for-the-badge)](./LICENSE)

[🌐 Dashboard](https://bxthub.com/bxt-auth/) · [📦 Examples + Built Libs](./examples) · [🛠️ Library Source Projects](./lib-projects)

</div>

---

## 📁 Repository Structure

```text
BXT-Auth/
├── examples/        # 📦 Ready-to-use examples + pre-built libraries (.lib, .dll, .jar, .rlib, .whl, dist/, .luac)
└── lib-projects/    # 🛠️ Standalone library source projects ONLY (for customizing & rebuilding each library)
```

---

## ✨ Key Features

- **17 Languages Ready Out of the Box** — C++, C#, WPF, VB.NET, Unity, Java, Rust, Go, Python, JavaScript, TypeScript, React, Vue, PHP, Ruby, Perl, and Lua (FiveM & Roblox).
- **Built-in Cloudflare DNS (`1.1.1.1` / `1.0.0.1`)** — Every library resolves `bxthub.com` directly via Cloudflare DNS / DoH with multi-IP failover so ISP DNS blocks never break authentication.
- **Automatic Hardware ID (HWID)** — Automatically reads the real Windows SID (`S-1-5-21-...`) or Linux `machine-id` on desktop/server runtimes, and generates a persistent browser fingerprint (`WEB-...`) on web runtimes.
- **Full API v1.2 Support** — `init`, `login`, `register`, `license`, `upgrade`, `check`, `var`, `getvar`, `setvar`, `log`, `webhook`, `ban`, `checkblacklist`, `fetchStats`, `chat`, and `2FA`.

---

## 🚀 Supported Languages (17/17)

| # | Language | Examples + Built Library (`examples/`) | Built Artifact | Library Source Project (`lib-projects/`) |
|:-:|:---|:---|:---|:---|
| 1 | **C++ (x64 / x86)** | [`examples/cpp/`](./examples/cpp/) (`example.cpp`) | `x64/BXTAuth.lib`, `x86/BXTAuth.lib` | [`lib-projects/cpp/`](./lib-projects/cpp/) (`BXTAuth.vcxproj`) |
| 2 | **C# (.NET)** | [`examples/csharp/`](./examples/csharp/) (`example/Program.cs`) | `BXTAuth.dll` | [`lib-projects/csharp/`](./lib-projects/csharp/) (`BXTAuth.csproj`) |
| 3 | **WPF (.NET)** | [`examples/wpf/`](./examples/wpf/) (`example/AuthExample.cs`) | `BXTAuth.WPF.dll` | [`lib-projects/wpf/`](./lib-projects/wpf/) (`BXTAuth.WPF.csproj`) |
| 4 | **VB.NET** | [`examples/vbnet/`](./examples/vbnet/) (`example/Program.vb`) | `BXTAuth.VB.dll` | [`lib-projects/vbnet/`](./lib-projects/vbnet/) (`BXTAuth.VB.vbproj`) |
| 5 | **Unity (C#)** | [`examples/unity/`](./examples/unity/) (`example.cs`) | `BXTAuthAPI.cs` | [`lib-projects/unity/`](./lib-projects/unity/) (UPM Package) |
| 6 | **Java** | [`examples/java/`](./examples/java/) (`Example.java`) | `BXTAuth-all.jar`, `BXTAuth.jar` | [`lib-projects/java/`](./lib-projects/java/) (`pom.xml` / `build.ps1`) |
| 7 | **Rust** | [`examples/rust/`](./examples/rust/) (`examples/usage.rs`) | `libbxtauth.rlib` | [`lib-projects/rust/`](./lib-projects/rust/) (`Cargo.toml`) |
| 8 | **Go** | [`examples/go/`](./examples/go/) (`example/main.go`) | `bxtauth.go` (`go.mod`) | [`lib-projects/go/`](./lib-projects/go/) (`go.mod`) |
| 9 | **Python** | [`examples/python/`](./examples/python/) (`example.py`) | `dist/bxtauth-1.2.0-py3-none-any.whl` | [`lib-projects/python/`](./lib-projects/python/) (`pyproject.toml`) |
| 10 | **JavaScript** | [`examples/javascript/`](./examples/javascript/) (`example.js`) | `bxtauth.js` | [`lib-projects/javascript/`](./lib-projects/javascript/) (`package.json`) |
| 11 | **TypeScript** | [`examples/typescript/`](./examples/typescript/) (`example.ts`) | `dist/bxtauth.js` + `.d.ts` | [`lib-projects/typescript/`](./lib-projects/typescript/) (`tsconfig.json`) |
| 12 | **React** | [`examples/react/`](./examples/react/) (`example.tsx`) | `dist/bxtauth.js` + `.d.ts` | [`lib-projects/react/`](./lib-projects/react/) (`tsconfig.json`) |
| 13 | **Vue 3** | [`examples/vue/`](./examples/vue/) (`example.vue`) | `dist/bxtauth.js` + `.d.ts` | [`lib-projects/vue/`](./lib-projects/vue/) (`tsconfig.json`) |
| 14 | **PHP** | [`examples/php/`](./examples/php/) (`example.php`) | `bxtauth.php` | [`lib-projects/php/`](./lib-projects/php/) (`composer.json`) |
| 15 | **Ruby** | [`examples/ruby/`](./examples/ruby/) (`example.rb`) | `bxtauth.rb` | [`lib-projects/ruby/`](./lib-projects/ruby/) (`bxtauth.gemspec`) |
| 16 | **Perl** | [`examples/perl/`](./examples/perl/) (`example.pl`) | `BXTAuth.pm` | [`lib-projects/perl/`](./lib-projects/perl/) (`Makefile.PL`) |
| 17 | **Lua (FiveM / Roblox)** | [`examples/lua/`](./examples/lua/) (`example.lua`) | `bxtauth_fivem.luac`, `bxtauth_roblox.luac` | [`lib-projects/lua/`](./lib-projects/lua/) (`build.ps1`) |

---

## ⚡ Quick Start Examples

### C# (.NET)
```csharp
using BXTAuth;

var app = new api(
    name: "your_app_name",
    ownerid: "your_owner_id",
    secret: "your_app_secret",
    version: "1.0"
);

app.init();
app.login("username", "password"); // or app.license("your_license_key");
```

### C++ (x64 / x86)
```cpp
#include "auth.hpp"

BXTAuth::api app("your_app_name", "your_owner_id", "1.0", "https://bxthub.com/bxt-auth/api/1.2/", "");
app.init();
app.login("username", "password"); // or app.license("your_license_key");
```

### Python
```python
import bxtauth

app = bxtauth.api(
    name="your_app_name",
    ownerid="your_owner_id",
    secret="your_app_secret",
    version="1.0",
    hash_to_check=""
)
app.login("username", "password")  # or app.license("your_license_key")
```

### JavaScript / Node.js
```js
import BXTAuth from "./examples/javascript/bxtauth.js";

const app = new BXTAuth({
  name: "your_app_name",
  ownerid: "your_owner_id",
  secret: "your_app_secret",
  version: "1.0",
});

await app.init();
await app.login("username", "password"); // or await app.license("your_license_key");
```

### Rust
```rust
use bxtauth::BXTAuthApi;

let mut app = BXTAuthApi::new("your_app_name", "your_owner_id", "your_app_secret", "1.0", "");
app.init(None)?;
app.login("username", "password", None)?; // auto-detects HWID on Windows
```

---

## 🛠️ Rebuilding Libraries from Source

Edit any library source inside [`lib-projects/`](./lib-projects/) and rebuild all compiled libraries straight into [`examples/`](./examples/) with one command on Windows:

```powershell
cd lib-projects
.\build-all.ps1
```

---

## 📄 License

Distributed under the [MIT License](./LICENSE).  
Built & maintained by **[BXTHub](https://bxthub.com/bxt-auth/)**.
