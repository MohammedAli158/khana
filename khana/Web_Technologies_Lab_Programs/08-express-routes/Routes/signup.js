const express = require("express");
const router = express.Router();
router.get("/", (req, res) => res.sendFile(require("path").join(__dirname, "..", "public", "signup.html")));
router.post("/", (req, res) => res.send("<h2>Signup request received.</h2>"));
module.exports = router;
