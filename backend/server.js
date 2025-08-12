const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from backend!" });
});


// This should be at the end
app.listen(5000, '0.0.0.0', () => {
    console.log("Server running on port 5000");
});

