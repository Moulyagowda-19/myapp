const express = require("express");
const app = express();
const PORT = 5000;

// Middleware (optional)
app.use(express.json());

// ✅ API route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from Backend!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
