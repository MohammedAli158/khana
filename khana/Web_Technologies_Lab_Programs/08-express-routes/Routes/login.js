const express = require("express");
const router = express.Router();
router.get("/", (req, res) => res.sendFile(require("path").join(__dirname, "..", "public", "login.html")));
router.post("/", (req, res) => res.send("<h2>Login request received.</h2>"));
module.exports = router;
