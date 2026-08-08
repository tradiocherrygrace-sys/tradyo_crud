import express from "express";
import cors from "cors";
import { dbClient } from "./dbconnection.js";

const server = express();

server.use(cors());
server.use(express.json()); 

server.get("/", (req, res) => {
  res.json({ message: "Tradyo Server API is live!" });
});

server.post("/user", async (req, res) => {
  const payload = req.body; 

  const insertQuery = `INSERT INTO users (user_login, user_pass, fname, lname, gender, user_level, branch_cd, email, user_activation_key, isActive) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  const values = [payload.user_login, payload.user_pass, payload.fname, payload.lname, payload.gender, payload.user_level, payload.branch_cd, payload.email, payload.user_activation_key, payload.isActive];

  try {
    await dbClient.execute({ sql: insertQuery, args: values });
    res.status(201).json({ message: "User added successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

server.get("/user", async (req, res) => {
  try {
    const dbResponse = await dbClient.execute("SELECT * FROM users");
    res.json(dbResponse.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

server.get("/user/:id", async (req, res) => {
  const targetId = req.params.id;
  try {
    const dbResponse = await dbClient.execute({
      sql: "SELECT * FROM users WHERE user_id = ?",
      args: [targetId],
    });
    
    if (dbResponse.rows.length > 0) {
      res.json(dbResponse.rows[0]);
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

server.put("/user/:id", async (req, res) => {
  const targetId = req.params.id;
  const payload = req.body;

  const updateQuery = `UPDATE users SET user_login = ?, user_pass = ?, fname = ?, lname = ?, gender = ?, user_level = ?, branch_cd = ?, email = ?, user_activation_key = ?, isActive = ? WHERE user_id = ?`;
  const values = [payload.user_login, payload.user_pass, payload.fname, payload.lname, payload.gender, payload.user_level, payload.branch_cd, payload.email, payload.user_activation_key, payload.isActive, targetId];

  try {
    await dbClient.execute({ sql: updateQuery, args: values });
    res.json({ message: "User updated successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

server.delete("/user/:id", async (req, res) => {
  const targetId = req.params.id;
  try {
    await dbClient.execute({
      sql: "DELETE FROM users WHERE user_id = ?",
      args: [targetId],
    });
    res.json({ message: "User deleted successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT_NUM = 3000;
server.listen(PORT_NUM, () => {
  console.log(`Server is running and listening on http://localhost:${PORT_NUM}`);
});

export default server;