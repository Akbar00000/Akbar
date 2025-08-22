import express from "express";
import jwt from "jsonwebtoken";
import { SECRET } from "../config.js";
import { getUsers, saveUsers } from "../controller/db.js";

const router = express.Router();


router.post("/register", (req, res) => {
  let users = getUsers();
  const { username, password, role } = req.body;

  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: "" });
  }

  users.push({ username, password, role: role || "user" });
  saveUsers(users);

  res.json({ message: "Registration successful" });
});


router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const users = getUsers();

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign({ username: user.username, role: user.role }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

export default router;
