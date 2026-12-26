
import { useContext, useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { CartContext } from "../context/CartContext";
import API from "../api/axios";

function Products() {
  const { addToCart } = useContext(CartContext);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        setProducts(response.data.products);
      } catch (error) {
        console.error(error);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading products...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-slate-100 px-8 py-12">
      <h1 className="text-4xl font-bold text-center text-slate-900 mb-3">
        Our Products
      </h1>

      <p className="text-center text-slate-500 mb-10">
        Explore our latest collection
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
        {products.map((product) => (
          <ProductCard
            key={product._id}
            product={{
              ...product,
              id: product._id,
            }}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Products;
