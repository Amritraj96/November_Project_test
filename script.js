// Global array to store employee objects
let employees = [];
// Counter for unique ID generation, starts at 1
let nextId = 1;

// Get DOM elements
const nameInput = document.getElementById('nameInput');
const professionInput = document.getElementById('professionInput');
const ageInput = document.getElementById('ageInput');
const addUserBtn = document.getElementById('addUserBtn');
const messageContainer = document.getElementById('messageContainer');
const employeesList = document.getElementById('employeesList');
const employeesCount = document.getElementById('employeesCount');

/**
 * Renders the list of employees and updates the employee count message.
 */
function renderEmployees() {
    // Clear the current list
    employeesList.innerHTML = ''; 

    // Update the employee count message
    const count = employees.length;
    employeesCount.textContent = `You have ${count} Employee${count === 1 ? '' : 's'}.`;

    // Map over the employees array to create and append HTML for each employee
    employees.forEach((employee, index) => {
        // Create the main card container
        const card = document.createElement('div');
        card.classList.add('employee-card');
        // Use the ID for tracking the element for deletion
        card.dataset.employeeId = employee.id; 

        // Create the details section
        const details = document.createElement('div');
        details.classList.add('employee-details');
        details.innerHTML = `
            <span>${index + 1}.</span>
            <span class="detail-label">Name:</span> <span>${employee.name}</span>
            <span class="detail-label">Profession:</span> <span>${employee.profession}</span>
            <span class="detail-label">Age:</span> <span>${employee.age}</span>
        `;
        
        // Create the delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete User';
        deleteBtn.classList.add('delete-btn');
        // Attach the delete handler to the button
        deleteBtn.addEventListener('click', () => deleteEmployee(employee.id)); 

        // Assemble the card
        card.appendChild(details);
        card.appendChild(deleteBtn);

        // Append the completed card to the list container
        employeesList.appendChild(card);
    });
}

/**
 * Handles the process of adding a new employee.
 */
function addEmployee() {
    const name = nameInput.value.trim();
    const profession = professionInput.value.trim();
    const age = parseInt(ageInput.value.trim(), 10);

    // Clear previous message
    messageContainer.innerHTML = '';

    // --- Error Message Check (Required Fields) ---
    if (!name || !profession || isNaN(age) || age < 1) {
        messageContainer.innerHTML = 'Error : Please Make sure All the fields are filled before adding in an employee !';
        messageContainer.className = 'message-container error-message';
        return; // Stop execution if validation fails
    }

    // Create the new employee object
    const newEmployee = {
        id: nextId++, // Assign current ID and increment for the next one
        name: name,
        profession: profession,
        age: age
    };

    // Add the new employee to the array
    employees.push(newEmployee);

    // --- Success Message ---
    messageContainer.innerHTML = 'Success : Employee Added!';
    messageContainer.className = 'message-container success-message';

    // Clear the form inputs
    nameInput.value = '';
    professionInput.value = '';
    ageInput.value = '';

    // Re-render the list to show the new employee
    renderEmployees();
}

/**
 * Handles the deletion of a specific employee by ID.
 * @param {number} id - The unique ID of the employee to delete.
 */
function deleteEmployee(id) {
    // Filter the array to create a new array without the employee to be deleted
    employees = employees.filter(employee => employee.id !== id);

    // Re-render the list to update the UI
    renderEmployees();

    // Optionally show a message
    messageContainer.innerHTML = 'Success : Employee Deleted!';
    messageContainer.className = 'message-container success-message';
}

// Attach the addEmployee function to the Add User button's click event
addUserBtn.addEventListener('click', addEmployee);

// Initial render to show "You have 0 Employees." on page load
renderEmployees();