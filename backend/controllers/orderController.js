
import mongoose from "mongoose";
import Order from "../models/Order.js";
import Product from "../models/Product.js";

// Create a new order
export const createOrder = async (req, res) => {
  try {
    const { customer, items } = req.body;

    // Validate customer information
    if (
      !customer?.name ||
      !customer?.email ||
      !customer?.address
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required customer details",
      });
    }

    // Validate cart
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty",
      });
    }

    // Validate product IDs and quantities
    for (const item of items) {
      if (
        !mongoose.Types.ObjectId.isValid(item.productId) ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product or quantity",
        });
      }
    }

    // Get original products from MongoDB
    const productIds = items.map((item) => item.productId);

    const products = await Product.find({
      _id: { $in: productIds },
    });

    if (products.length !== new Set(productIds).size) {
      return res.status(400).json({
        success: false,
        message: "One or more products were not found",
      });
    }

    // Calculate total using database prices
    let totalAmount = 0;

    const orderItems = items.map((item) => {
      const product = products.find(
        (p) => p._id.toString() === item.productId
      );

      totalAmount += product.price * item.quantity;

      return {
        productId: product._id.toString(),
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      };
    });

    // Save order in MongoDB
    const order = await Order.create({
      customer,
      items: orderItems,
      totalAmount,
      currency: "USD",
    });

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order,
    });

  } catch (error) {
    console.error("Order Creation Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create order",
    });
  }
};
