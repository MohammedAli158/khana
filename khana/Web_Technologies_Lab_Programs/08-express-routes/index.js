const express = require("express");
const path = require("path");
const app = express();
const PORT = 8080;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const loginRoutes = require("./Routes/login");
const signupRoutes = require("./Routes/signup");
app.use("/Login", loginRoutes);
app.use("/Signup", signupRoutes);

app.get("/", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.get("/display/:name/:password", (req, res) => {
  res.send(`<h1>Route Parameter Demonstration</h1><p>Name: ${escapeHtml(req.params.name)}</p><p>Password parameter received.</p>`);
});
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
