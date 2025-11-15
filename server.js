const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ------------------------
// CREATE USER
// ------------------------
app.post("/users", (req, res) => {
    const { name, email } = req.body;

    const sql = "INSERT INTO users (name, email) VALUES (?, ?)";
    db.query(sql, [name, email], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ message: "User added", id: result.insertId });
    });
});

// ------------------------
// READ ALL USERS
// ------------------------
app.get("/users", (req, res) => {
    db.query("SELECT * FROM users", (err, results) => {
        if (err) return res.status(500).send(err);
        res.send(results);
    });
});

// ------------------------
// UPDATE USER
// ------------------------
app.put("/users/:id", (req, res) => {
    const { name, email } = req.body;
    const sql = "UPDATE users SET name=?, email=? WHERE id=?";

    db.query(sql, [name, email, req.params.id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ message: "User updated" });
    });
});

// ------------------------
// DELETE USER
// ------------------------
app.delete("/users/:id", (req, res) => {
    const sql = "DELETE FROM users WHERE id=?";

    db.query(sql, [req.params.id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.send({ message: "User deleted" });
    });
});

// ------------------------
// Start Server
// ------------------------
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
