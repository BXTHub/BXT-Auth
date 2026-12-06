// Usage with compiled BXTAuth.WPF.dll in a WPF Window/App:
// Reference ..\BXTAuth.WPF.dll in your WPF .csproj (see example.csproj)

using System;
using System.Threading.Tasks;
using System.Windows;
using BXTAuth;

namespace BXTAuthWpfExample
{
    public static class AuthExample
    {
        public static api BXTAuthApp = new api(
            name: "your_app_name",
            ownerid: "your_owner_id",
            secret: "your_app_secret",
            version: "1.0"
        );

        public static async Task<bool> InitializeAndLoginAsync(string username, string password)
        {
            await BXTAuthApp.init();
            if (!BXTAuthApp.response.success)
            {
                MessageBox.Show("Init failed: " + BXTAuthApp.response.message, "BXTAuth");
                return false;
            }

            await BXTAuthApp.login(username, password);
            if (!BXTAuthApp.response.success)
            {
                MessageBox.Show("Login failed: " + BXTAuthApp.response.message, "BXTAuth");
                return false;
            }

            MessageBox.Show($"Welcome {BXTAuthApp.user_data.username}!", "BXTAuth");
            return true;
        }
    }
}
