import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ProductToCartPage() {
  const [cart, setCart] = useState(() => {
    try {
      const raw = sessionStorage.getItem("cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const navigate = useNavigate();

  useEffect(() => {
    try {
      sessionStorage.setItem("cart", JSON.stringify(cart));
    } catch {}
  }, [cart]);

  const addToCart = (product) => setCart((prev) => [...prev, product]);
  const removeFromCart = (index) =>
    setCart((prev) => prev.filter((_, i) => i !== index));
  const clearCart = () => setCart([]);
  const goToCheckout = () => navigate("/checkout", { state: { cart } });

  const itemCount = cart.length;
  const subtotal = cart.reduce((s, it) => s + Number(it.price || 0), 0);
  const tax = +(subtotal * 0.0).toFixed(2);
  const shipping = itemCount > 0 ? 0 : 0;
  const total = +(subtotal + tax + shipping).toFixed(2);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      {/* Header */}
      <header className="mb-6 text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold">Cart Demo</h1>
        <p className="text-gray-500 mt-1 sm:text-base text-sm">
          Responsive demo — works well on phones and desktops.
        </p>
      </header>

      {/* Main Container */}
      <div className="flex flex-col md:grid md:grid-cols-3 gap-6">
        {/* Products & Cart */}
        <main className="order-1 md:col-span-2 space-y-6">
          {/* Products */}
          <section
            aria-label="Sample products"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {/* Pro License */}
            <div className="flex flex-col rounded-lg border p-4 shadow-sm bg-white">
              <div className="flex-1">
                <h3 className="font-semibold text-lg sm:text-xl">Pro License</h3>
                <p className="text-gray-500 mt-1 sm:text-base text-sm">
                  $49 — Single user license
                </p>
              </div>
              <button
                onClick={() =>
                  addToCart({ id: 1, name: "Pro License", price: 49 })
                }
                className="mt-4 w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-base font-medium transition"
              >
                Add Pro License
              </button>
            </div>

            {/* Enterprise License */}
            <div className="flex flex-col rounded-lg border p-4 shadow-sm bg-white">
              <div className="flex-1">
                <h3 className="font-semibold text-lg sm:text-xl">
                  Enterprise License
                </h3>
                <p className="text-gray-500 mt-1 sm:text-base text-sm">
                  $99 — Team / Business license
                </p>
              </div>
              <button
                onClick={() =>
                  addToCart({ id: 2, name: "Enterprise License", price: 99 })
                }
                className="mt-4 w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-md text-base font-medium transition"
              >
                Add Enterprise License
              </button>
            </div>
          </section>

          {/* Cart Section */}
          <section aria-labelledby="cart-heading" className="mt-6">
            <h2 id="cart-heading" className="text-lg sm:text-xl font-semibold mb-2">
              Your Cart
            </h2>

            {cart.length === 0 ? (
              <p className="text-gray-500 text-center sm:text-left text-base mt-3">
                Your cart is empty.
              </p>
            ) : (
              <ul className="divide-y border rounded-md overflow-hidden bg-white mt-3">
                {cart.map((item, i) => (
                  <li
                    key={`${item.id}-${i}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 gap-2"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-base truncate">{item.name}</p>
                      <p className="text-gray-500 text-sm mt-1">
                        ${Number(item.price).toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(i)}
                      className="w-full sm:w-auto px-4 py-2 border rounded-md hover:bg-gray-100 text-base transition"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </main>

        {/* Order Summary */}
        <aside className="order-2 md:col-span-1 mt-6 md:mt-0">
          <div className="rounded-lg border p-4 shadow-sm bg-white md:sticky md:top-20">
            <h2 className="text-lg sm:text-xl font-semibold">Order Summary</h2>

            <div className="mt-4 space-y-3">
              <div className="flex justify-between text-base">
                <span>Items</span>
                <span className="font-medium">{itemCount}</span>
              </div>
              <div className="flex justify-between text-base">
                <span>Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base">
                <span>Tax</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base">
                <span>Shipping</span>
                <span className="font-medium">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-base font-semibold border-t pt-4">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3">
                <button
                  onClick={goToCheckout}
                  disabled={cart.length === 0}
                  className={`w-full px-6 py-3 rounded-lg font-semibold text-base transition ${
                    cart.length === 0
                      ? "bg-green-300 text-white cursor-not-allowed"
                      : "bg-green-600 hover:bg-green-700 text-white"
                  }`}
                >
                  Go to Checkout
                </button>
                <button
                  onClick={clearCart}
                  className="w-full px-4 py-3 border rounded-md text-base hover:bg-gray-100 transition"
                >
                  Clear Cart
                </button>
              </div>

              <p className="text-gray-500 text-sm mt-3 text-center sm:text-left">
                Prices are shown in USD. Session-stored cart is synced automatically.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}