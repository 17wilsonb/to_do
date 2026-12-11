/* Imports */
import "./styles.css";

/* Classes */
class Item {
    constructor(name) {
        this.name = name;
        this.completed = false;
    }

    toggleCompleted() {
        this.completed = !this.completed;
    }
}

/* DOM Manipulation */
// Anchor point to html doc:
const content = document.getElementById("content");

// Header:
const headline = document.createElement("h1");
headline.textContent = "To Do List";
content.appendChild(headline);

// Image:
const image = document.createElement("img");
image.src = "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dG9fc2V0fGVufDB8fDB8fHwxNjU5ODUwMzI1&auto=format&fit=crop&w=800&q=60";
image.alt = "To Do List Image";
content.appendChild(image);

// Description:
const description = document.createElement("p");
description.textContent = "Manage your tasks efficiently with our simple to-do list app.";
content.appendChild(description);

// To Do List Container:
const todoContainer = document.createElement("div");
todoContainer.id = "todo-container";
content.appendChild(todoContainer);

// Input Field:
const inputField = document.createElement("input");
inputField.type = "text";
inputField.placeholder = "Enter a new task...";
todoContainer.appendChild(inputField);

// Add Button:
const addButton = document.createElement("button");
addButton.textContent = "Add Task";
todoContainer.appendChild(addButton);

// Task List:
const taskList = document.createElement("ul");
todoContainer.appendChild(taskList);

// Event Listener for Add Button:
addButton.addEventListener("click", () => {
    const taskName = inputField.value.trim();
    if (taskName) {
        const newItem = new Item(taskName);
        addTaskToList(newItem);
        inputField.value = ""; // Clear input field
    }
});

// Function to Add Task to List:
function addTaskToList(item) {
    const listItem = document.createElement("li");
    listItem.textContent = item.name;

    // Toggle completed state on click
    listItem.addEventListener("click", () => {
        item.toggleCompleted();
        listItem.style.textDecoration = item.completed ? "line-through" : "none";
    });

    taskList.appendChild(listItem);
}