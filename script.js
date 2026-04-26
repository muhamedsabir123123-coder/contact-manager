// A. GRAB THE HTML ELEMENTS
// We tell JavaScript to find the form, the list area, and the message text on our page.
const form = document.getElementById('contactForm');
const contactList = document.getElementById('contactList');
const messageBox = document.getElementById('message');

// B. FUNCTION TO LOAD CONTACTS (The GET Request)
function loadContacts() {
    // 1. We ask the browser to fetch data from our PHP API
    fetch('get_contacts.php')
        // 2. We tell the browser to convert the PHP response into usable JSON data
        .then(response => response.json()) 
        // 3. Once we have the data, we do something with it
        .then(data => {
            // Clear the "Loading contacts..." text to make room for real data
            contactList.innerHTML = ''; 
            
            // If the database is empty, show a nice message
            if (data.length === 0) {
                contactList.innerHTML = '<p style="color:#777;">No contacts yet. Add one above!</p>';
                return;
            }

            // Loop through every single contact saved in the database
            data.forEach(contact => {
                // Create a new bullet point (li) for the list
                const li = document.createElement('li');
                li.className = 'contact-item';
                // Insert the specific name, phone, and email into the HTML
                li.innerHTML = `
                    <div class="contact-name">${contact.name}</div>
                    <div class="contact-details">📞 ${contact.phone} &nbsp;|&nbsp; ✉️ ${contact.email}</div>
                `;
                // Add the new bullet point to the screen
                contactList.appendChild(li);
            });
        });
}

// C. RUN THE LOAD FUNCTION IMMEDIATELY
// This makes sure the contacts show up the second you open the page
loadContacts();

// D. FUNCTION TO SAVE A NEW CONTACT (The POST Request)
// We listen for the moment the user clicks the "Save Contact" button
form.addEventListener('submit', function(event) {
    // 1. Stop the page from refreshing (which is the default annoying behavior)
    event.preventDefault(); 

    // 2. Gather the text the user typed into the input boxes
    const newContact = {
        name: document.getElementById('name').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value
    };

    // 3. Send that data to our PHP API
    fetch('add_contact.php', {
        method: 'POST', // Tell the API we are sending data, not just getting it
        headers: {
            'Content-Type': 'application/json' // Tell PHP we are speaking JSON
        },
        body: JSON.stringify(newContact) // Turn our data into a clean JSON string
    })
    .then(response => response.json()) // Convert the server's reply to JSON
    .then(data => {
        // 4. Check if the PHP file sent back a success message
        if(data.message) {
            messageBox.style.color = "green"; // Make text green
            messageBox.textContent = data.message; // Show "Contact added successfully!"
            form.reset(); // Clear the text boxes so they are empty again
            loadContacts(); // Refresh the list at the bottom to show the new person!
        } else {
            // If there is an error, show it in red
            messageBox.style.color = "red";
            messageBox.textContent = data.error;
        }
    });
});