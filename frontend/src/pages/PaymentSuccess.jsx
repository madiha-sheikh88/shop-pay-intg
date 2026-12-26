
import { useContext, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/axios";
import { CartContext } from "../context/CartContext";

function PaymentSuccess() {
  const { clearCart } = useContext(CartContext);

  const [searchParams] = useSearchParams();

  const [status, setStatus] = useState("verifying");
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const verifyPayment = async () => {
      const sessionId = searchParams.get("session_id");

      if (!sessionId) {
        setStatus("failed");
        return;
      }

      try {
        const response = await API.get(
          `/payment/verify-payment?session_id=${encodeURIComponent(sessionId)}`
        );

        if (response.data.paymentStatus === "paid") {
          setOrderId(response.data.orderId);
          clearCart();
          setStatus("success");
        } else {
          setStatus("failed");
        }

      } catch (error) {
        console.error("Payment Verification Error:", error);
        setStatus("failed");
      }
    };

    verifyPayment();
  }, [searchParams, clearCart]);

  if (status === "verifying") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold">
          Verifying your payment...
        </h2>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-red-600">
          Payment verification failed!
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-green-50 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md w-full">

        <div className="text-6xl mb-4">✅</div>

        <h1 className="text-3xl font-bold text-green-600 mb-3">
          Payment Successful!
        </h1>

        <p className="text-gray-600 mb-6">
          Your payment has been verified. Thank you for your purchase!
        </p>

        <p className="text-sm text-gray-500 break-all">
          Order ID: {orderId}
        </p>

      </div>
    </div>
  );
}

export default PaymentSuccess;
