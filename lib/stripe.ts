import Stripe from "stripe"

console.log("Stripe Secret Key:", process.env.STRIPE_SECRET_KEY); // Debugging line to check if the key is loaded
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)