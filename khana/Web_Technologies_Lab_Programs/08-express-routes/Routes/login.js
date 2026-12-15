// Login router. Mounted at /Login in index.js.
const express = require("express");
const path = require("path");
const router = express.Router();

// GET /Login -> show the login form.
router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "login.html"));
});

// POST /Login -> handle the submitted form.
router.post("/", (req, res) => {
  res.send("<h2>Login request received.</h2>");
});

module.exports = router;
