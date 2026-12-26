
import { Link } from "react-router-dom";

function PaymentCancelled() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-50 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md w-full">

        <div className="text-6xl mb-4">❌</div>

        <h1 className="text-3xl font-bold text-red-600 mb-3">
          Payment Cancelled
        </h1>

        <p className="text-gray-600 mb-6">
          Your payment was not completed. No payment has been confirmed.
          You can return to checkout and try again.
        </p>

        <Link
          to="/checkout"
          className="inline-block bg-lime-500 hover:bg-lime-600 text-slate-900 font-bold py-3 px-6 rounded-xl transition"
        >
          Return to Checkout
        </Link>

      </div>
    </div>
  );
}

export default PaymentCancelled;
