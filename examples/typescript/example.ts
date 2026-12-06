// Run with Node 22+ native TypeScript or ts-node:
//   node example.ts
// Or using compiled dist/bxtauth.js:
//   const BXTAuth = require("./dist/bxtauth.js").default;

import BXTAuth from "./src/bxtauth.ts";

const BXTAuthApp = new BXTAuth({
  name: "your_app_name",
  ownerid: "your_owner_id",
  secret: "your_app_secret",
  version: "1.0",
});

async function main() {
  await BXTAuthApp.init();
  console.log("Initialized!");

  await BXTAuthApp.login("username", "password");
  console.log("Logged in as:", BXTAuthApp.user_data?.username);
  console.log("HWID:", BXTAuthApp.user_data?.hwid);

  await BXTAuthApp.check();
  await BXTAuthApp.log("User logged in from TypeScript example");
  process.exit(0);
}

main();
