<?php
// 1. Grab the database connection
require 'db.php';

// 2. Tell the browser we are sending JSON data back, not HTML
header('Content-Type: application/json');

// 3. Write the instruction to get all contacts from the table
$sql = "SELECT id, name, phone, email FROM contacts";
$result = $conn->query($sql);

// 4. Create an empty list to hold our contacts
$contacts = array();

// 5. If we have contacts, add them to our list one by one
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $contacts[] = $row;
    }
}

// 6. Send the list back as JSON
echo json_encode($contacts);
?>