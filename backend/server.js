// ============================
// server.js — Backend
// ============================
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
let db;

// Connect to MongoDB
async function connectDB() {
  await client.connect();
  db = client.db("registration_db");
  console.log("✅ MongoDB connected");
}
connectDB();

// ============================
// Registration Route
// ============================
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  await db.collection("users").insertOne({ name, email, password });
  res.json({ message: "User registered successfully!" });
});

// ============================
// Login Route
// ============================
app.post("/login", async (req, res) => {
  const { name, password } = req.body;
  const user = await db.collection("users").findOne({ name, password });

  if (user) {
    res.json({ message: "Login successful!" });
  } else {
    res.json({ message: "Try again" });
  }
});

// ============================
// Server Running
// ============================
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
