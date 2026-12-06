' Usage with compiled BXTAuth.VB.dll:
' Run: dotnet run --project example.vbproj

Imports System
Imports BXTAuth

Module Program
    Public BXTAuthApp As New api(
        name:="your_app_name",
        ownerid:="your_owner_id",
        secret:="your_app_secret",
        version:="1.0"
    )

    Sub Main(args As String())
        BXTAuthApp.init()
        Console.WriteLine("Initialized successfully!")

        Console.Write("Username: ")
        Dim username As String = Console.ReadLine()
        Console.Write("Password: ")
        Dim password As String = Console.ReadLine()

        If BXTAuthApp.login(username, password) Then
            Console.WriteLine("Logged in as: " & BXTAuthApp.user_data.username)
            Console.WriteLine("HWID: " & BXTAuthApp.user_data.hwid)
        Else
            Console.WriteLine("Login failed.")
        End If
    End Sub
End Module
