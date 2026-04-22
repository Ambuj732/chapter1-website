"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { baseUrl } from "@/lib/Url";
import { PlanDetails } from "@/static_data/PlanDetails";

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const planName = searchParams.get("planDetails");

  const [form, setForm] = useState({
    firstname: "",
    email: "",
    phone: "",
    amount: "",
    productinfo: "Test Product",
  });

  useEffect(() => {
    if (planName) {
      const plan = PlanDetails?.find((plan) => plan.id === planName);
      if (plan) {
        setForm({
          ...form,
          productinfo: plan.title,
          amount: parseFloat(String(plan.price)).toFixed(2),
        });
      } else {
        router.push("/pricing");
      }
    } else {
      router.push("/pricing");
    }
  }, [planName]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${baseUrl}/initiatePaymentLink`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          amount: parseFloat(form.amount).toFixed(2),
          phone: form.phone.replace(/\D/g, ""),
        }),
      });

      const data = await res.json();

      if (data.st) {
        window.location.href = data.paymentUrl;
      } else {
        setError(data.msg || "Failed to initiate payment");
        setLoading(false);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-[#E8F3EE] rounded-2xl shadow-xl p-8 max-w-md w-full border border-Border">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">💳 Checkout</h1>
          <p className="text-gray-500 mt-2">
            You will be redirected to secure payment page
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handlePayment} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Full Name <span className="text-red">*</span>
            </label>
            <input
              type="text"
              name="firstname"
              value={form.firstname}
              onChange={handleChange}
              required
              minLength={2}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c4edd7] focus:outline-none"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email <span className="text-red">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c4edd7] focus:outline-none"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Phone (10 digits) <span className="text-red">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              maxLength={10}
              pattern="[0-9]{10}"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c4edd7] focus:outline-none"
              placeholder="9876543210"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Amount (₹) <span className="text-red">*</span>
            </label>
            <input
              type="number"
              name="amount"
              disabled
              value={form.amount}
              onChange={handleChange}
              required
              min="1"
              step="0.01"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c4edd7] focus:outline-none"
              placeholder="500.00"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Plan <span className="text-red">*</span>
            </label>
            <input
              type="text"
              disabled
              name="productinfo"
              value={form.productinfo}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#c4edd7] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-lg font-semibold text-lg mt-4 button"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Redirecting to payment...
              </span>
            ) : (
              `Pay ₹ ${form.amount || "0.00"} →`
            )}
          </button>

          <p className="text-center text-xs text-gray-400 mt-3">
            🔒 You will be securely redirected to EaseBuzz payment page
          </p>
        </form>
      </div>
    </div>
  );
}
