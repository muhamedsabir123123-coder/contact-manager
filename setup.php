<?php
// 1. Grab the database connection we just made
require 'db.php';

// 2. Write the instructions to build the "contacts" table
$sql = "CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL
)";

// 3. Ask the database to run the instructions
if ($conn->query($sql) === TRUE) {
    echo "<br>Table 'contacts' created successfully!";
} else {
    echo "<br>Error creating table: " . $conn->error;
}
?>