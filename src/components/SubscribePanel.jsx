// src/components/SubscribePanel.jsx
import React, { useState } from "react";

export default function SubscribePanel() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // ekhane API call korte paro subscription er jonno
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <div className="bg-[#ABD1FE] dark:bg-[#121A2D] text-black dark:text-white py-8 px-4 md:px-20 w-full relative z-10">
      <h2 className="text-xl md:text-2xl font-bold mb-2 text-center">
        Subscribe to Our Newsletter
      </h2>
      <p className="text-center mb-4 text-sm">
        Get the latest updates, offers, and news straight to your inbox.
      </p>

      {submitted ? (
        <p className="text-center font-semibold">{`Thank you for subscribing!`}</p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row items-center justify-center gap-2"
        >
          <label htmlFor="subscribe-email" className="sr-only">
            Email address
          </label>
          <input
            id="subscribe-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full md:w-1/2 px-4 py-2 rounded-md border border-black/20 bg-white/70 placeholder-black/70 focus:outline-none focus:ring-2 focus:ring-black/30 text-black text-sm"
            aria-label="Enter your email"
          />
          <button
            type="submit"
            className="mt-2 md:mt-0 px-6 py-2 bg-black/10 hover:bg-black/20 border border-black/20 text-black font-semibold rounded-md transition text-sm 
                       dark:bg-gradient-to-r dark:from-[#2563EB] dark:to-[#3B82F6] dark:border-none dark:text-white dark:hover:opacity-90"
            aria-label="Subscribe"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}