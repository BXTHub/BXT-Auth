// Run from lib/go/example/:
//   go run .

package main

import (
	"bxtauth"
	"bufio"
	"fmt"
	"os"
	"strings"
)

func main() {
	bxtauth.Api("your_app_name", "your_owner_id", "1.0", "")
	fmt.Println("Initialized! Session:", bxtauth.SessionID)

	reader := bufio.NewReader(os.Stdin)
	fmt.Print("Username: ")
	user, _ := reader.ReadString('\n')
	fmt.Print("Password: ")
	pass, _ := reader.ReadString('\n')

	bxtauth.Login(strings.TrimSpace(user), strings.TrimSpace(pass))
	fmt.Printf("Logged in as %s (HWID: %s, IP: %s)\n", bxtauth.Username, bxtauth.HWID, bxtauth.IP)

	bxtauth.Check()
	bxtauth.Log("User logged in from Go example")
}
