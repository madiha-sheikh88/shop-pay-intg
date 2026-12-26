
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {

  const { cartCount } = useContext(CartContext);

  return (
    <nav className="bg-slate-900 text-white px-8 py-5 flex items-center justify-between">

      {/* Shop Logo */}
      <Link to="/" className="text-2xl font-bold text-lime-400">
        E-com Shop
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-8">

        <Link to="/" className="hover:text-lime-400 transition">
          Products
        </Link>

        <Link
          to="/cart"
          className="hover:text-lime-400 transition relative flex items-center gap-2"
        >
          Cart 🛒

          {cartCount > 0 && (
            <span className="absolute -top-3 -right-4 bg-red-500 text-white text-xs font-bold rounded-full min-w-5 h-5 flex items-center justify-center px-1">
              {cartCount}
            </span>
          )}

        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
