// Program 8: Express routes, routers and route parameters.

const express = require("express");
const path = require("path");
const app = express();
const PORT = 8080;

// Middleware: parse form data and JSON, and serve files from public/.
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Use the separate route files for /Login and /Signup.
const loginRoutes = require("./Routes/login");
const signupRoutes = require("./Routes/signup");
app.use("/Login", loginRoutes);
app.use("/Signup", signupRoutes);

// Home page.
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

// Route parameters: :name and :password are read from the URL.
app.get("/display/:name/:password", (req, res) => {
  const safeName = escapeHtml(req.params.name); // avoid HTML injection
  res.send(
    `<h1>Route Parameter Demonstration</h1>` +
    `<p>Name: ${safeName}</p>` +
    `<p>Password parameter received.</p>`
  );
});

// Small helper that escapes special HTML characters.
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
