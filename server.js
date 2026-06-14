const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 8001;

app.use(cors());
app.use(express.json());

// Admin data (hardcoded for demo)
const ADMIN = {
  username: "admin",
  password: "Avest@0o021(**06",
  id: 1,
  role: "admin",
};

// Login endpoint
app.post("/api/login", (req, res) => {
  console.log("Login request:", req.body);

  const { username, password } = req.body;

  if (username === ADMIN.username && password === ADMIN.password) {
    res.json({
      success: true,
      token: "demo-token-" + Date.now(),
      username: ADMIN.username,
      role: ADMIN.role,
    });
  } else {
    res.status(401).json({
      success: false,
      error: "Invalid credentials",
    });
  }
});

// Get admin data (protected)
app.get("/api/admin", (req, res) => {
  const token = req.headers.authorization;

  if (token && token.includes("demo-token")) {
    res.json({
      username: ADMIN.username,
      role: ADMIN.role,
    });
  } else {
    res.status(401).json({ error: "Unauthorized" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📝 Login: POST http://localhost:${PORT}/api/login`);
});
