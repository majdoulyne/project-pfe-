"use client";

import AuthTemplate from "@/app/component/AuthTemplate";
import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";

export default function ForgetPwd() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email", { duration: 7000 });
      return;
    }

    toast.success("Check your email for the reset link!", {
      duration: 8000,
    });

    setEmail("");
  };

  return (
    <AuthTemplate>

      <Toaster
        position="top-center"
        containerStyle={{
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
        toastOptions={{
          duration: 8000,
          className:
            "text-xl px-12 py-8 rounded-2xl shadow-2xl text-center font-semibold",
        }}
      />

      {/* Title */}
      <h1 className="text-2xl font-semibold text-white text-center mb-2">
        Forgot Password
      </h1>

      {/* Subtitle */}
      <p className="text-gray-400 text-sm text-center mb-6">
        Enter your email and we&apos;ll send you a reset link.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full bg-[#111827] border border-white/10 text-white 
          rounded-lg px-4 py-3 placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg
          hover:bg-blue-700 transition font-medium"
        >
          Send Reset Link
        </button>

      </form>

    </AuthTemplate>
  );
}