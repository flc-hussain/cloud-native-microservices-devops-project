const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3003;

let orders = [
  { id: 1, userId: 1, productId: 1, quantity: 1, status: "Confirmed" },
  { id: 2, userId: 2, productId: 3, quantity: 2, status: "Pending" }
];

app.get("/", (req, res) => {
  res.send("Order Service is running");
});

app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    service: "order-service"
  });
});

app.get("/orders", (req, res) => {
  res.json(orders);
});

app.post("/orders", (req, res) => {
  const newOrder = {
    id: orders.length + 1,
    userId: req.body.userId,
    productId: req.body.productId,
    quantity: req.body.quantity,
    status: "Pending"
  };

  orders.push(newOrder);

  res.status(201).json({
    message: "Order created successfully",
    order: newOrder
  });
});

app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});