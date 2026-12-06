# Run from lib/ruby/:
#   ruby example.rb

require_relative 'bxtauth'

app = BXTAuth.new
app.Api("your_app_name", "your_owner_id", "your_app_secret", "1.0")
app.Init
puts "Initialized! Session: #{BXTAuth::SessionID}"

print "Username: "
user = gets.chomp
print "Password: "
pass = gets.chomp

app.Login(user, pass)
puts "Logged in as: #{BXTAuth::User_data['username']} (HWID: #{BXTAuth::User_data['hwid']})"
puts "Session valid: #{app.check}"
app.log("User logged in from Ruby example")
