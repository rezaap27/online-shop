// server.js
const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("data.json");
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Custom login endpoint - SERVER CHECKS CREDENTIALS
server.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  // Read database
  const db = router.db;
  const admin = db.get("admin").value();

  // Server checks if credentials match
  if (admin.username === username && admin.password === password) {
    res.json({
      success: true,
      message: "Login successful",
      username: admin.username,
      token: "fake-jwt-token-123", // In real app, generate real JWT
    });
  } else {
    res.status(401).json({
      success: false,
      error: "Invalid username or password",
    });
  }
});

// Protected route example
server.get("/api/protected", (req, res) => {
  const token = req.headers.authorization;

  if (token === "fake-jwt-token-123") {
    res.json({ data: "This is protected data" });
  } else {
    res.status(401).json({ error: "Unauthorized" });
  }
});

server.use(router);
server.listen(8000, () => {
  console.log("JSON Server with auth is running on port 8000");
});
