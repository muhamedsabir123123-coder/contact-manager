<?php
// 1. Grab the database connection
require 'db.php';

// 2. Tell the browser we are sending JSON data back, not HTML
header('Content-Type: application/json');

// 3. Receive the data sent from the frontend
$data = json_decode(file_get_contents("php://input"));

// 4. Check if the name, phone, and email were actually sent
if (isset($data->name) && isset($data->phone) && isset($data->email)) {
    
    $name = $data->name;
    $phone = $data->phone;
    $email = $data->email;

    // 5. Write the instruction to save this new person into the "contacts" table
    $sql = "INSERT INTO contacts (name, phone, email) VALUES ('$name', '$phone', '$email')";

    // 6. Run the instruction and send a JSON success or error message
    if ($conn->query($sql) === TRUE) {
        echo json_encode(["message" => "Contact added successfully!"]);
    } else {
        echo json_encode(["error" => "Error adding contact: " . $conn->error]);
    }
} else {
    // If data is missing, send an error back
    echo json_encode(["error" => "Please provide a name, phone, and email."]);
}
?>