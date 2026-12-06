// Run from lib/javascript/:
//   node example.js

import BXTAuth from "./bxtauth.js";

const BXTAuthApp = new BXTAuth({
  name: "your_app_name",
  ownerid: "your_owner_id",
  secret: "your_app_secret",
  version: "1.0",
});

(async () => {
  await BXTAuthApp.init();
  console.log("Initialized!");

  await BXTAuthApp.login("username", "password");
  console.log("Logged in as:", BXTAuthApp.user_data.username);
  console.log("HWID:", BXTAuthApp.user_data.hwid);

  await BXTAuthApp.check();
  await BXTAuthApp.log("User logged in from JavaScript example");
  process.exit(0);
})();
