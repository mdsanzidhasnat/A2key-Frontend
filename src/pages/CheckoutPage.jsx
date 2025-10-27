// /home/sanzid/project/src/pages/CheckoutPage.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Try to get cart from navigation state first, fallback to sessionStorage
  const cart = React.useMemo(() => {
    if (location.state && Array.isArray(location.state.cart)) {
      return location.state.cart;
    }
    try {
      const stored = sessionStorage.getItem("cart");
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }, [location.state]);

  const subtotal = cart.reduce((s, it) => s + Number(it.price || 0), 0);
  const tax = +(subtotal * 0.0).toFixed(2);
  const shipping = cart.length > 0 ? 0 : 0;
  const total = +(subtotal + tax + shipping).toFixed(2);

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      <header className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold">Checkout</h1>
        <p className="text-sm text-gray-500 mt-1">
          Review your order and proceed to payment (demo).
        </p>
      </header>

      {cart.length === 0 ? (
        <div className="rounded-lg border p-6 text-center">
          <p className="text-gray-600 mb-4">Your cart is empty.</p>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md"
          >
            Back to shop
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <main className="md:col-span-2 space-y-4">
            <section>
              <h2 className="text-lg font-semibold mb-3">Items</h2>
              <ul className="divide-y rounded-md border overflow-hidden">
                {cart.map((item, i) => (
                  <li
                    key={`${item.id}-${i}`}
                    className="flex items-center justify-between gap-3 p-3"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-sm truncate">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        ${Number(item.price).toFixed(2)}
                      </p>
                    </div>
                    <div className="text-sm font-medium">${Number(item.price).toFixed(2)}</div>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-sm font-semibold">Notes</h3>
              <p className="text-xs text-gray-500 mt-2">
                This is a demo checkout page. Replace with your real checkout/process logic as needed.
              </p>
            </section>
          </main>

          <aside className="md:col-span-1">
            <div className="rounded-lg border p-4 shadow-sm">
              <h2 className="text-lg font-semibold">Order Summary</h2>

              <div className="mt-3 space-y-3">
                <div className="text-sm flex items-center justify-between">
                  <span>Items</span>
                  <span className="font-medium">{cart.length}</span>
                </div>

                <div className="text-sm flex items-center justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>

                <div className="text-sm flex items-center justify-between">
                  <span>Tax</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>

                <div className="text-sm flex items-center justify-between">
                  <span>Shipping</span>
                  <span className="font-medium">{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
                </div>

                <div className="border-t pt-3 text-sm flex items-center justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-3">
                  <button
                    onClick={() => {
                      // demo "place order": clear session cart and show confirmation
                      try {
                        sessionStorage.removeItem("cart");
                      } catch (e) {
                        /* ignore */
                      }
                      navigate("/", { replace: true });
                      // you can change this to a /thank-you or order confirmation route
                    }}
                    className="w-full px-6 py-3 rounded-lg font-semibold text-sm bg-green-600 hover:bg-green-700 text-white"
                  >
                    Place Order (demo)
                  </button>

                  <button
                    onClick={() => navigate(-1)}
                    className="w-full px-4 py-3 border rounded-md text-sm hover:bg-gray-50"
                  >
                    Back to Cart
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}