import React, { useState } from "react";
import { useCart } from "./CartContext";

function Navbar() {
  const { cart, removeItem } = useCart();
  const [open, setOpen] = useState(false);

  const totalCount = cart.reduce((s, it) => s + (it.quantity || 1), 0);
  const totalPrice = cart.reduce(
    (s, it) => s + (it.price || 0) * (it.quantity || 1),
    0
  );

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="inline-flex items-center gap-2 px-3 py-2 border rounded hover:bg-gray-100"
      >
        <span className="font-medium">Cart</span>
        <span className="ml-1 text-sm text-gray-600">({totalCount})</span>
        <span className="ml-3 font-semibold">${totalPrice}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 bg-white border rounded shadow-lg z-40 p-3">
          <h4 className="font-semibold mb-2">Cart Items ({totalCount})</h4>
          {cart.length === 0 ? (
            <div className="text-sm text-gray-500">Your cart is empty.</div>
          ) : (
            <ul className="space-y-2 max-h-64 overflow-auto">
              {cart.map((item) => (
                <li
                  key={item?.id}
                  className="flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-medium">{item?.title}</div>
                    <div className="text-xs text-gray-500">
                      Qty: {item?.quantity || 1} • $
                      {(item?.price || 0) * (item?.quantity || 1)}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <button
                      onClick={() => removeItem(item?.id)}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default Navbar;
