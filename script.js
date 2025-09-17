let tasks = []
const taskForm = document.getElementById("taskForm")
const taskTable = document.getElementById("taskTable")

// Function to handle form submissions
function handleSubmission(event) {
    event.preventDefault(); // this function stops our form from reloading the page
    // TODO: Get form input values
    const taskName = document.getElementById('taskName').value
    const taskDescription = document.getElementById('taskDescription').value
    const taskDeadline = document.getElementById('taskDeadline').value
    // TODO: Validate input fields
    if (taskName == "" || taskDeadline == "") {
        alert('Task name and deadline are required!')
        return
    }
    // TODO: Update the tasks array
    tasks.push({ name:taskName, description: taskDescription, deadline: taskDeadline })
    render();
}

// Function to render tasks in the table
function render() {
    // TODO: Use array methods to create a new table row of data for each item in the array
    taskTable.innerHTML = tasks.map(task => `
        <tr>
        <td>${task.name}</td>
        <td>${task.description}</td>
        <td>${task.deadline}</td>
        <td><button onclick="markTaskComplete(this)">Complete</button></td>
        <td><button onclick="removeTask(this)">Remove</button></td>
        </tr>
        `).join('');
}

// Function to mark a task as complete
function markTaskComplete(button) {
    const row = button.closest('tr');
    const rowIndex = Array.from(taskTable.querySelectorAll('tbody tr')).indexOf(row);
    
    if (rowIndex >= 0 && rowIndex < tasks.length) {
        tasks[rowIndex].completed = true;
        row.style.textDecoration = 'line-through';
        row.style.opacity = '0.6';
        button.textContent = 'Completed';
        button.disabled = true;
    }
}

// Function to remove a task
function removeTask(button) {
    const row = button.closest('tr');
    const rowIndex = Array.from(taskTable.querySelectorAll('tbody tr')).indexOf(row);
    
    if (rowIndex >= 0 && rowIndex < tasks.length) {
        tasks.splice(rowIndex, 1);
        render();
    }
}

// Function to initialize the table
function init() {
    taskTable.innerHTML = ''; // Clear the table
    tasks = []; // Reset the tasks array
    render(); // Call the render function
}

// Event listener for form submission
taskForm.addEventListener('submit', handleSubmission);

// Call the init function to set up the initial state of the app
init()