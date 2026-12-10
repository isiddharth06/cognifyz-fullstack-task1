
const express = require("express");

const app = express();

// Configure EJS as the template engine
app.set("view engine", "ejs");

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(__dirname));

// Home route
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

// Handle form submission

app.post("/submit", (req, res) => {

    const name = req.body.name?.trim();
    const email = req.body.email?.trim();
    const message = req.body.message?.trim();

    // Check empty fields
    if (!name || !email || !message) {
        return res.status(400).send(
            "<h1>Error: All fields are required!</h1><a href='/'>Go Back</a>"
        );
    }

    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).send(
            "<h1>Error: Please enter a valid email address!</h1><a href='/'>Go Back</a>"
        );
    }

    console.log("Form Submitted Successfully!");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    // Display dynamic EJS page
    res.render("result", {
        name,
        email,
        message
    });

});


// Handle invalid URLs (404 error)
app.use((req, res) => {
    res.status(404).render("error", {
        errorCode: 404,
        errorTitle: "Page Not Found",
        errorMessage: "Sorry, the page you are looking for does not exist."
    });
});

// Handle server errors (500 error)
app.use((err, req, res, next) => {

    console.error("Server Error:", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render("error", {
        errorCode: 500,
        errorTitle: "Internal Server Error",
        errorMessage: "Something went wrong. Please try again later."
    });

});


// Escape user input before displaying it as HTML
function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
