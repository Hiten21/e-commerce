import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://fakestoreapi.com/products/${encodeURIComponent(id)}`)
      .then(async (res) => {
        const data = await res.json();

        setLoading(false);
        setProduct(data);
      })

      .catch((err) => console.log("error while calling api", err))
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div>Loading product...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">{product?.title}</h2>
      <div className="flex gap-6">
        <div className="w-1/3">
          <img
            src={product?.image}
            alt={product?.title}
            className="w-full object-contain"
          />
        </div>
        <div className="flex-1">
          <div className="text-lg font-semibold mb-2">${product?.price}</div>
          <p className="text-sm text-gray-700">{product?.description}</p>
          <div className="mt-4 text-sm text-gray-600">
            Category: {product?.category}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
