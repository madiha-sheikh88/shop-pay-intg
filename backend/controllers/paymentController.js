
import mongoose from "mongoose";
import Order from "../models/Order.js";
import stripe from "../config/stripe.js";

// Create Stripe Checkout Session
export const createCheckoutSession = async (req, res) => {
  try {
    const { orderId } = req.body;

    // Validate Order ID
    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Order ID",
      });
    }

    // Find existing order
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Prevent payment for an already-paid order
    if (order.paymentStatus === "paid") {
      return res.status(400).json({
        success: false,
        message: "This order has already been paid",
      });
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      allowed_payment_method_types: ["card"],

      mode: "payment",

      customer_email: order.customer.email,

      line_items: order.items.map((item) => ({
        price_data: {
          currency: order.currency.toLowerCase(),

          product_data: {
            name: item.name,
          },

          unit_amount: Math.round(item.price * 100),
        },

        quantity: item.quantity,
      })),

      metadata: {
        orderId: order._id.toString(),
      },

      client_reference_id: order._id.toString(),

      success_url: `${process.env.CLIENT_URL}/payment-success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url: `${process.env.CLIENT_URL}/payment-cancelled`,
    });

    // Save Stripe session reference
    order.paymentProvider = "stripe";
    order.paymentReference = session.id;

    await order.save();

    res.status(200).json({
      success: true,
      message: "Stripe Checkout Session created",
      checkoutUrl: session.url,
    });

  } catch (error) {
    console.error("Stripe Checkout Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create payment session",
    });
  }
};


export const stripeWebhook = async (req, res) => {
  const signature = req.headers["stripe-signature"];

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.error("Webhook Signature Error:", error.message);

    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  try {
    if (event.type === "checkout.session.completed") {
      const session = event.data.object;

      if (session.payment_status === "paid") {
        const orderId = session.metadata.orderId;

        await Order.findByIdAndUpdate(orderId, {
          paymentStatus: "paid",
          orderStatus: "processing",
        });

        console.log("Order Payment Verified:", orderId);
      }
    }

    res.status(200).json({ received: true });
  } catch (error) {
    console.error("Webhook Processing Error:", error);

    res.status(500).json({
      success: false,
      message: "Webhook processing failed",
    });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { session_id } = req.query;

    if (!session_id) {
      return res.status(400).json({
        success: false,
        message: "Session ID is required",
      });
    }

    // Retrieve the actual Checkout Session from Stripe
    const session = await stripe.checkout.sessions.retrieve(session_id);

    if (session.payment_status !== "paid") {
      return res.status(400).json({
        success: false,
        message: "Payment has not been completed",
      });
    }

    // Find the order linked to this Stripe session
    const order = await Order.findOne({
      _id: session.metadata.orderId,
      paymentReference: session.id,
      paymentProvider: "stripe",
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

// Synchronize MongoDB with Stripe's confirmed payment
if (order.paymentStatus !== "paid") {
  order.paymentStatus = "paid";
  order.orderStatus = "processing";
  await order.save();
}

res.status(200).json({
  success: true,
  message: "Payment verified successfully",
  orderId: order._id,
  paymentStatus: order.paymentStatus,
});

  } catch (error) {
    console.error("Payment Verification Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to verify payment",
    });
  }
};
