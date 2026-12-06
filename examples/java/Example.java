// Compile & Run using standalone BXTAuth-all.jar (no extra jars needed):
//   javac -cp BXTAuth-all.jar Example.java
//   java -cp ".;BXTAuth-all.jar" Example

import org.spray.bxtauth.api.BXTAuth;
import org.spray.bxtauth.user.UserData;
import java.util.Scanner;

public class Example {
    public static void main(String[] args) {
        BXTAuth app = new BXTAuth(
            "your_app_name",
            "your_owner_id",
            "1.0",
            "https://bxthub.com/bxt-auth/api/1.2/"
        );

        app.init();

        Scanner sc = new Scanner(System.in);
        System.out.print("Username: ");
        String username = sc.nextLine();
        System.out.print("Password: ");
        String password = sc.nextLine();

        app.login(username, password);
        UserData user = app.getUserData();
        if (user != null) {
            System.out.println("Logged in as: " + user.getUsername());
            System.out.println("Subscription: " + user.getSubscription());
            System.out.println("Expiry: " + user.getExpiry());
        } else {
            System.out.println("Login failed.");
        }
    }
}
