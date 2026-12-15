// Program 12 (backend): a small REST service that returns JSON data.

const express = require("express");
const cors = require("cors"); // lets the React app on another port call this server
const path = require("path");
const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

// Read a JSON file from the data folder and return its contents.
const readJson = (file) => require(path.join(__dirname, "data", file));

// Each route returns one JSON file.
app.get("/students", (req, res) => res.json(readJson("students.json")));
app.get("/imarks", (req, res) => res.json(readJson("imarks.json")));
app.get("/emarks", (req, res) => res.json(readJson("emarks.json")));

app.listen(PORT, () => console.log(`REST service running at http://localhost:${PORT}`));
