const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const PORT = 8080;
app.use(cors());
app.use(express.json());

const readJson = (file) => require(path.join(__dirname, "data", file));
app.get("/students", (req, res) => res.json(readJson("students.json")));
app.get("/imarks", (req, res) => res.json(readJson("imarks.json")));
app.get("/emarks", (req, res) => res.json(readJson("emarks.json")));

app.listen(PORT, () => console.log(`REST service running at http://localhost:${PORT}`));
