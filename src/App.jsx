import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./CartContext";
import HomePage from "./HomePage";
import ProductDetailPage from "./ProductDetailPage";
import Navbar from "./Navbar";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="App">
          <header className="p-5 flex items-center justify-between bg-blue-400">
            <h1 className="text-2xl font-bold">My Store</h1>
            <Navbar />
          </header>
          <main className=" bg-gray-500 px-5">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
            </Routes>
          </main>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
