const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

const users = [
  {
    id: 1,
    name: "Ali Khan",
    email: "ali@example.com",
    role: "customer"
  },
  {
    id: 2,
    name: "Sara Ahmed",
    email: "sara@example.com",
    role: "admin"
  }
];

app.get("/", (req, res) => {
  res.send("User Service is running");
});

app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    service: "user-service"
  });
});

app.get("/users", (req, res) => {
  res.json(users);
});

app.post("/login", (req, res) => {
  const { email } = req.body;

  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(401).json({
      message: "Invalid login"
    });
  }

  res.json({
    message: "Login successful",
    token: "sample-jwt-token",
    user: user
  });
});

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});