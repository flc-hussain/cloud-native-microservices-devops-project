const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3004;

let notifications = [
  { id: 1, message: "Order #1 confirmed successfully" },
  { id: 2, message: "Product inventory updated" }
];

app.get("/", (req, res) => {
  res.send("Notification Service is running");
});

app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    service: "notification-service"
  });
});

app.get("/notifications", (req, res) => {
  res.json(notifications);
});

app.post("/notify", (req, res) => {
  const notification = {
    id: notifications.length + 1,
    message: req.body.message || "New notification generated"
  };

  notifications.push(notification);

  res.status(201).json({
    message: "Notification created",
    notification
  });
});

app.listen(PORT, () => {
  console.log(`Notification Service running on port ${PORT}`);
});