
function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition">

      <div className="h-48 bg-slate-100 rounded-xl flex items-center justify-center text-7xl">
        {product.image}
      </div>

      <h2 className="text-xl font-bold text-slate-800 mt-5">
        {product.name}
      </h2>

      <p className="text-lime-600 font-bold text-lg mt-2">
        ${product.price}
      </p>

      <button
        onClick={() => addToCart(product)}
        className="w-full bg-slate-900 text-white py-3 rounded-xl mt-5 hover:bg-lime-500 hover:text-slate-900 transition font-semibold"
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
