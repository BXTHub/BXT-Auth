// Drop BXTAuthAPI.cs and this script into your Unity project's Assets/Scripts/ folder.
using UnityEngine;
using BXTAuth;

public class BXTAuthUnityExample : MonoBehaviour
{
    public static api BXTAuthApp = new api(
        name: "your_app_name",
        ownerid: "your_owner_id",
        secret: "your_app_secret",
        version: "1.0"
    );

    void Start()
    {
        BXTAuthApp.init();
        if (!BXTAuthApp.response.success)
        {
            Debug.LogError("[BXTAuth] Init failed: " + BXTAuthApp.response.message);
            return;
        }
        Debug.Log("[BXTAuth] Initialized!");
    }

    public void Login(string username, string password)
    {
        BXTAuthApp.login(username, password);
        if (BXTAuthApp.response.success)
            Debug.Log("[BXTAuth] Welcome " + BXTAuthApp.user_data.username);
        else
            Debug.LogError("[BXTAuth] Login failed: " + BXTAuthApp.response.message);
    }

    public void LoginWithLicense(string key)
    {
        BXTAuthApp.license(key);
        if (BXTAuthApp.response.success)
            Debug.Log("[BXTAuth] License valid for " + BXTAuthApp.user_data.username);
        else
            Debug.LogError("[BXTAuth] License failed: " + BXTAuthApp.response.message);
    }
}
