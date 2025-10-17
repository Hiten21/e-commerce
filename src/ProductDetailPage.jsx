import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const { addItem, cart } = useCart();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${encodeURIComponent(id)}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        setProduct(data);
      })
      .catch((err) => console.error("Failed to load product", err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  function handleAddToCart() {
    try {
      addItem({ id: product.id, title: product.title, price: product.price });
      setAdded(true);
      console.log("Cart now:", cart);
    } catch (err) {
      console.error("Failed to add to cart", err);
    }
  }

  if (loading) return <div>Loading product...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 bg-slate-200">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-sm text-blue-600"
      >
        Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 flex items-center justify-center">
          <img
            src={product?.image}
            alt={product?.title}
            className="max-h-96 object-contain"
          />
        </div>
        <div className="md:col-span-2">
          <h1 className="text-2xl font-bold mb-2">{product?.title}</h1>
          <div className="text-lg font-semibold text-green-700 mb-4">
            ${Number(product?.price).toFixed(2)}
          </div>
          <p className="text-sm text-gray-700 mb-4">{product?.description}</p>
          <div className="mb-4 text-sm text-gray-600">
            Category: <span className="capitalize">{product?.category}</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleAddToCart}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              aria-pressed={added}
            >
              {added ? "Added" : "Add to Cart"}
            </button>
            <Link to="/" className="text-sm text-gray-700">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
