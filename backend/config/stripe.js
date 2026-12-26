import dotenv from "dotenv";
import Stripe from "stripe";

dotenv.config();

console.log(
  "Stripe Key Loaded:",
  process.env.STRIPE_SECRET_KEY ? "YES" : "NO"
);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);



export default stripe;
