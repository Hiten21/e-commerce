import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

// get the search value from the url
const getCategoriesFromUrl = () => {
  const params = new URLSearchParams(window.location.search);

  return params.getAll("category");
};

const setCategoriesInUrl = (categories) => {
  const params = new URLSearchParams();
  categories.forEach((c) => params.append("category", c));
  window.history.replaceState(
    {},
    "",
    `${window.location.pathname}?${params.toString()}`
  );
};

function HomePage() {
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState(getCategoriesFromUrl());
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch  categories
  useEffect(() => {
    fetch("https://fakestoreapi.com/products/categories")
      .then(async (res) => {
        const data = await res.json();
        setCategories(data);
      })
      .catch((err) => console.log("Error fetching categories", err));
  }, []);

  // Fetch when categories changea
  useEffect(() => {
    setLoading(true);

    const fetchProducts = async () => {
      try {
        let url = "https://fakestoreapi.com/products";

        // If categories are multiple,
        if (selected.length > 0) {
          const requests = selected.map((cat) =>
            fetch(
              `https://fakestoreapi.com/products/category/${encodeURIComponent(
                cat
              )}`
            ).then((res) => res.json())
          );

          // set into one array
          const data = await Promise.all(requests);
          setProducts(data.flat());
        } else {
          // no category selected then fetch all product
          const res = await fetch(url);
          const data = await res.json();
          setProducts(data);
        }
      } catch (err) {
        console.lo("Error fetching products:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
    setCategoriesInUrl(selected);
  }, [selected]);

  // toggle category selection
  const toggleCategory = (cat) => {
    setSelected((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Products</h2>

      {/* Category Filters */}
      <div className="mb-6">
        <h3 className="font-semibold mb-2">Filter by category</h3>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selected.includes(cat)}
                onChange={() => toggleCategory(cat)}
              />
              <span className="capitalize text-gray-800">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            id={p.id}
            name={p.title}
            price={p.price}
            image={p.image}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
