
import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Wireless Headphones",
    price: 50,
    image: "🎧",
  },
  {
    name: "Smart Watch",
    price: 80,
    image: "⌚",
  },
  {
    name: "Keyboard",
    price: 35,
    image: "⌨️",
  },
  {
    name: "Mouse",
    price: 20,
    image: "🖱️",
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    for (const product of products) {
      await Product.updateOne(
        { name: product.name },
        { $set: product },
        { upsert: true }
      );
    }

    console.log("Products added successfully!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

seedProducts();
