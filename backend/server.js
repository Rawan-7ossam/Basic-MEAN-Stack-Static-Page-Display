const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/ecommerceDB");

const Product = mongoose.model("Product", {
  name: String,
  price: Number,
  image: String,
  category: String,
  description: String
});

// add data
app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.send(product);
});

// get data
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.send(products);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});