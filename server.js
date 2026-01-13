const express = require("express");
const db = require("./db/connection.js");
const logger = require("morgan"); // Middleware
const methodOverride = require("method-override"); // Middleware
const path = require("path"); // Middleware

const app = express();

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(logger("dev"));
app.use(express.static(path.join(__dirname, "public")));

// Routes (GET, POST, PUT, DELETE) ex. app.get("endpoint", () => {})
app.get("/", (req, res) => {
  res.render("index.ejs");
});

// DB and Server Connection
db.on("connected", () => {
  console.clear();
  console.log("You are connected to your MongoDB Database.");

  app.listen(3000, () => {
    console.log("Your server is running in PORT 3000");
  });
});
