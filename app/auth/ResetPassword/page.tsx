"use client";

import AuthTemplate from "@/app/component/AuthTemplate";
import { useState } from "react";
import { toast, Toaster } from "react-hot-toast";

export default function ResetPwd() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      toast.error("Please fill in both fields", { duration: 7000 });
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match", { duration: 7000 });
      return;
    }

    setLoading(true);

    try {
      // Call your backend here to reset password
      // await authClient.resetPassword({ password });

      toast.success("Password successfully reset!", {
        duration: 8000,
      });

      // Optionally clear inputs
      setPassword("");
      setConfirmPassword("");
    } catch {
      toast.error("Something went wrong. Try again.", { duration: 7000 });
    }

    setLoading(false);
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

      <h1 className="text-2xl font-semibold text-white text-center mb-2">
        Reset Password
      </h1>

      <p className="text-gray-400 text-sm text-center mb-6">
        Enter your new password below.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          placeholder="New Password"
          className="w-full bg-[#111827] border border-white/10 text-white 
          rounded-lg px-4 py-3 placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm New Password"
          className="w-full bg-[#111827] border border-white/10 text-white 
          rounded-lg px-4 py-3 placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg
          hover:bg-blue-700 transition font-medium"
          disabled={loading}
        >
          {loading ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </AuthTemplate>
  );
}