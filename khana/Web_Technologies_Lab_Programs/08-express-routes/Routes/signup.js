// Signup router. Mounted at /Signup in index.js.
const express = require("express");
const path = require("path");
const router = express.Router();

// GET /Signup -> show the signup form.
router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "signup.html"));
});

// POST /Signup -> handle the submitted form.
router.post("/", (req, res) => {
  res.send("<h2>Signup request received.</h2>");
});

module.exports = router;
