
import { useContext, useState } from "react";
import API from "../api/axios";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cart } = useContext(CartContext);

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };


const handleSubmit = async (e) => {
  e.preventDefault();

  if (cart.length === 0) {
    setMessage("Your cart is empty!");
    return;
  }

  try {
    setLoading(true);
    setMessage("");

    // Step 1: Create Order in MongoDB
    const orderResponse = await API.post("/orders", {
      customer,
      items: cart.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
      })),
    });

    const orderId = orderResponse.data.order._id;

    console.log("Created Order:", orderId);

    // Step 2: Create Stripe Checkout Session
    const paymentResponse = await API.post(
      "/payment/create-checkout-session",
      { orderId }
    );

    // Step 3: Redirect customer to Stripe Checkout
    const checkoutUrl = paymentResponse.data.checkoutUrl;

    if (!checkoutUrl) {
      throw new Error("Stripe Checkout URL was not received");
    }

    window.location.href = checkoutUrl;

  } catch (error) {
    console.error("Checkout Error:", error);

    setMessage(
      error.response?.data?.message ||
      error.message ||
      "Failed to process checkout"
    );
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen bg-slate-100 px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-10">
        Checkout
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Customer Details */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-md p-7"
        >
          <h2 className="text-2xl font-bold mb-6">
            Customer Details
          </h2>

          <label className="block font-medium mb-2">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={customer.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
            className="w-full border border-slate-300 rounded-lg p-3 mb-5"
          />

          <label className="block font-medium mb-2">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={customer.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            className="w-full border border-slate-300 rounded-lg p-3 mb-5"
          />

          <label className="block font-medium mb-2">
            Delivery Address
          </label>

          <textarea
            name="address"
            value={customer.address}
            onChange={handleChange}
            placeholder="Enter your delivery address"
            required
            rows="4"
            className="w-full border border-slate-300 rounded-lg p-3 mb-5"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-lime-500 hover:bg-lime-600 text-slate-900 font-bold py-3 rounded-xl transition disabled:opacity-50"
          >
            {loading ? "Creating Order..." : "Continue to Payment"}
          </button>

          {message && (
            <p className="mt-4 text-center text-sm break-words">
              {message}
            </p>
          )}
        </form>

        {/* Order Summary */}
        <div className="bg-slate-900 text-white rounded-2xl shadow-md p-7">
          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b border-slate-700 py-4"
            >
              <div>
                <p className="font-semibold">
                  {item.name}
                </p>

                <p className="text-slate-400 text-sm">
                  Quantity: {item.quantity}
                </p>
              </div>

              <p className="font-semibold text-lime-400">
                ${item.price * item.quantity}
              </p>
            </div>
          ))}

          <div className="flex justify-between mt-8 text-xl font-bold">
            <span>Total</span>
            <span className="text-lime-400">${total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
