// Build & Run (x64, Developer Command Prompt for VS 2022):
//   cl /EHsc /std:c++17 /MD /DCURL_STATICLIB /DSODIUM_STATIC /I"include\x64" example.cpp /link /LIBPATH:"x64" BXTAuth.lib libcurl.lib libsodium.lib ws2_32.lib crypt32.lib wldap32.lib normaliz.lib zlib.lib winhttp.lib advapi32.lib shell32.lib bcrypt.lib
//   example.exe

#include "auth.hpp"
#include <iostream>
#include <string>

int main() try {
    BXTAuth::api BXTAuthApp(
        "your_app_name",
        "your_owner_id",
        "1.0",
        "https://bxthub.com/bxt-auth/api/1.2/",
        ""
    );

    BXTAuthApp.init();
    if (!BXTAuthApp.response.success) {
        std::cerr << "Init failed: " << BXTAuthApp.response.message << "\n";
        return 1;
    }
    std::cout << "Initialized successfully!\n";

    std::cout << "[1] Login  [2] Register  [3] License\nChoice: ";
    int choice = 0;
    std::cin >> choice;

    if (choice == 1) {
        std::string user, pass;
        std::cout << "Username: "; std::cin >> user;
        std::cout << "Password: "; std::cin >> pass;
        BXTAuthApp.login(user, pass);
    } else if (choice == 2) {
        std::string user, pass, key;
        std::cout << "Username: "; std::cin >> user;
        std::cout << "Password: "; std::cin >> pass;
        std::cout << "License Key: "; std::cin >> key;
        BXTAuthApp.regstr(user, pass, key);
    } else if (choice == 3) {
        std::string key;
        std::cout << "License Key: "; std::cin >> key;
        BXTAuthApp.license(key);
    }

    if (!BXTAuthApp.response.success) {
        std::cerr << "Auth failed: " << BXTAuthApp.response.message << "\n";
        return 1;
    }

    std::cout << "Welcome, " << BXTAuthApp.user_data.username
              << " | HWID: " << BXTAuthApp.user_data.hwid
              << " | IP: " << BXTAuthApp.user_data.ip << "\n";
    return 0;
} catch (const std::exception& ex) {
    std::cerr << "Error: " << ex.what() << "\n";
    return 1;
}
