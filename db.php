<?php
// 1. Database Credentials
$host = "127.0.0.1";
$user = "root";
$password = ""; // Leave this empty!
$dbname = "contact_manager_db";
$port = 3307; // This is the special door we opened to bypass XAMPP!

// 2. Create the Connection
$conn = new mysqli($host, $user, $password, $dbname, $port);

// 3. Check the Connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
} 


?>