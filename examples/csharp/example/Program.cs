// Usage with compiled BXTAuth.dll:
// Add <Reference Include="..\BXTAuth.dll" /> in your .csproj (see example.csproj)
// Run: dotnet run --project example.csproj

using System;
using BXTAuth;

namespace BXTAuthExample
{
    class Program
    {
        public static api BXTAuthApp = new api(
            name: "your_app_name",
            ownerid: "your_owner_id",
            secret: "your_app_secret",
            version: "1.0"
        );

        static void Main(string[] args)
        {
            BXTAuthApp.init();
            if (!BXTAuthApp.response.success)
            {
                Console.WriteLine("Init failed: " + BXTAuthApp.response.message);
                return;
            }

            Console.WriteLine("[1] Login  [2] Register  [3] License");
            Console.Write("Choice: ");
            string opt = Console.ReadLine();

            if (opt == "1")
            {
                Console.Write("Username: "); string u = Console.ReadLine();
                Console.Write("Password: "); string p = Console.ReadLine();
                BXTAuthApp.login(u, p);
            }
            else if (opt == "2")
            {
                Console.Write("Username: "); string u = Console.ReadLine();
                Console.Write("Password: "); string p = Console.ReadLine();
                Console.Write("License Key: "); string k = Console.ReadLine();
                BXTAuthApp.register(u, p, k);
            }
            else if (opt == "3")
            {
                Console.Write("License Key: "); string k = Console.ReadLine();
                BXTAuthApp.license(k);
            }

            if (!BXTAuthApp.response.success)
            {
                Console.WriteLine("Auth failed: " + BXTAuthApp.response.message);
                return;
            }

            Console.WriteLine($"Logged in as {BXTAuthApp.user_data.username} (HWID: {BXTAuthApp.user_data.hwid})");
            BXTAuthApp.check();
            Console.WriteLine("Session check: " + BXTAuthApp.response.message);
        }
    }
}
