import "./styles.css";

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