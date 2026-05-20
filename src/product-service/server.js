const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3002;

const products = [
  { id: 1, name: "Laptop", price: 150000, stock: 10 },
  { id: 2, name: "Mouse", price: 2500, stock: 50 },
  { id: 3, name: "Keyboard", price: 5500, stock: 25 },
  { id: 4, name: "Monitor", price: 45000, stock: 12 }
];

app.get("/", (req, res) => {
  res.send("Product Service is running");
});

app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    service: "product-service"
  });
});

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.json(product);
});

app.listen(PORT, () => {
  console.log(`Product Service running on port ${PORT}`);
});