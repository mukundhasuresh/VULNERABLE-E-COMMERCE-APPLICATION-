const express = require("express");
const bodyParser = require("body-parser");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const db = new sqlite3.Database("database.db");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

/*
INTENTIONALLY VULNERABLE LOGIN
- SQL Injection
- Plain text passwords
- No sessions
- Reflected XSS via error parameter
*/

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const query =
    "SELECT * FROM users WHERE username='" +
    username +
    "' AND password='" +
    password +
    "'";

  db.get(query, (err, row) => {
    if (row) {
      res.writeHead(302, {
        Location: "/?login=success"
      });
      res.end();
    } else {
      // ⚠️ Error message reflected without sanitization
      res.writeHead(302, {
        Location: "/login.html?error=Invalid credentials"
      });
      res.end();
    }
  });
});

// REGISTER (INTENTIONALLY INSECURE)
app.post("/register", (req, res) => {
  const { username, password } = req.body;

  const query =
    "INSERT INTO users (username, password) VALUES ('" +
    username +
    "','" +
    password +
    "')";

  db.run(query, () => {
    res.redirect("/login.html");
  });
});

app.listen(3000, () => {
  console.log("Running at http://localhost:3000");
});
