"use client";

import { useState } from "react";

export default function StatusPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const checkStatus = async () => {
    if (!email) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/status?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      setStatus(data?.status || "No record found");
    } catch (err) {
      setStatus("Error fetching status");
    }
    setLoading(false);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center py-10 relative"
      style={{
        backgroundImage: `url('/school.jpeg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Blur overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      {/* Status Checker Card */}
      <div className="relative bg-white/70 shadow-xl rounded-2xl p-8 w-full max-w-md backdrop-blur-md text-center">
        <h1 className="text-3xl font-bold mb-4 text-blue-600">
          Check Application Status
        </h1>
        <p className="text-gray-700 mb-6">
          Enter your registered email to track your application progress.
        </p>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border px-4 py-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={checkStatus}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Checking..." : "Check Status"}
        </button>

        {status && (
          <div className="mt-6">
            <span
              className={`inline-block px-4 py-2 rounded-lg text-sm font-semibold ${
                status.toLowerCase() === "accepted"
                  ? "bg-green-100 text-green-700"
                  : status.toLowerCase() === "pending"
                  ? "bg-yellow-100 text-yellow-700"
                  : status.toLowerCase() === "rejected"
                  ? "bg-red-100 text-red-700"
                  : "bg-gray-100 text-gray-700"
              }`}
            >
              {status}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
