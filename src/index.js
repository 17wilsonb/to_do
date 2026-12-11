import "./styles.css";

// Anchor point to html doc:
const content = document.getElementById("content");

// Header:
const headline = document.createElement("h1");
headline.textContent = "Welcome to our restaurant!";
content.appendChild(headline);

// Image:
const image = document.createElement("img");
image.src = "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cmVzdGF1cmFudHxlbnwwfHwwfHx8&auto=format&fit=crop&w=800&q=60";
image.alt = "Restaurant Image";
content.appendChild(image);

// Description:
const description = document.createElement("p");
description.textContent = "We offer a variety of delicious dishes made from the freshest ingredients. Come and enjoy a memorable dining experience with us!";
content.appendChild(description);