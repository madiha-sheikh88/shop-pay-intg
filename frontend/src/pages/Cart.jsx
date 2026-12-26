import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

  const { cart, updateQuantity, removeFromCart } =
    useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-slate-100 px-8 py-12">

      <h1 className="text-4xl font-bold text-center mb-10">
        Your Shopping Cart
      </h1>

      {cart.length === 0 ? (

        <p className="text-center text-slate-500 text-xl">
          Your cart is empty!
        </p>

      ) : (

        <div className="max-w-3xl mx-auto">

          {cart.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-xl shadow p-5 mb-4 flex flex-col sm:flex-row items-center justify-between gap-5"
            >

              <div className="flex items-center gap-5">

                <div className="text-5xl">
                  {item.image}
                </div>

                <div>
                  <h2 className="font-bold text-lg">
                    {item.name}
                  </h2>

                  <p className="text-slate-500">
                    ${item.price} each
                  </p>

                  <div className="flex items-center gap-3 mt-3">

                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="bg-slate-200 px-3 py-1 rounded-lg"
                    >
                      -
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="bg-slate-200 px-3 py-1 rounded-lg"
                    >
                      +
                    </button>

                  </div>
                </div>

              </div>

              <div className="text-right">

                <p className="font-bold text-lime-600 text-lg">
                  ${item.price * item.quantity}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 text-sm mt-3 hover:underline"
                >
                  Remove
                </button>

              </div>

            </div>

          ))}


          <div className="bg-slate-900 text-white rounded-xl p-6 mt-8">

            {/* Total Amount */}
            <div className="flex justify-between text-xl font-bold">
              <span>Total Amount</span>
              <span className="text-lime-400">${total}</span>
            </div>

            {/* Checkout Button */}
            <Link
              to="/checkout"
              className="block text-center bg-lime-500 hover:bg-lime-600 text-slate-900 font-bold py-3 rounded-xl mt-5 transition"
            >
              Proceed to Checkout
            </Link>

          </div>


        </div>

      )}

    </div>
  );
}

export default Cart;
