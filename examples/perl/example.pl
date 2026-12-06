#!/usr/bin/env perl
# Run from lib/perl/:
#   perl -I. example.pl

use strict;
use warnings;
use BXTAuth;

BXTAuth::Api("your_app_name", "your_owner_id", "your_app_secret", "1.0");
BXTAuth::Init();
print "\nInitialized!\n";

print "Username: ";
chomp(my $user = <STDIN>);
print "Password: ";
chomp(my $pass = <STDIN>);

BXTAuth::Login($user, $pass);
print "Logged in as: $BXTAuth::user_data{username} (HWID: $BXTAuth::user_data{hwid})\n";
print "Session valid: " . BXTAuth::Check() . "\n";
BXTAuth::Log("User logged in from Perl example");
