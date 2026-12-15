// Program 9: MVC (Model-View-Controller) with Express and EJS.

const express = require("express");
const path = require("path");
const app = express();
const PORT = 8080;

// Tell Express to use EJS to render the views.
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// MODEL: the data. (Placeholder values, no real personal data.)
const records = [
  { id: 1, name: "PLACEHOLDER_NAME_1", rollNumber: "PLACEHOLDER_ROLL_NUMBER_1", subject: "PLACEHOLDER_SUBJECT_1" },
  { id: 2, name: "PLACEHOLDER_NAME_2", rollNumber: "PLACEHOLDER_ROLL_NUMBER_2", subject: "PLACEHOLDER_SUBJECT_2" },
  { id: 3, name: "PLACEHOLDER_NAME_3", rollNumber: "PLACEHOLDER_ROLL_NUMBER_3", subject: "PLACEHOLDER_SUBJECT_3" }
];

// CONTROLLER: takes the request and passes the model data to the view.
app.get("/", (req, res) => {
  res.render("memo", { title: "PLACEHOLDER_TITLE", records });
});

app.listen(PORT, () => console.log(`MVC application running at http://localhost:${PORT}`));
