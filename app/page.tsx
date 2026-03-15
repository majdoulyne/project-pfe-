"use client";
import { useState } from "react";
import { authClient } from "./lib/auth-client";
import { Signup } from "./auth/Signup";
import { Signin } from "./auth/Signin";
import Signout from "./auth/Signout";
import Loading from "./component/Loading";
import AuthTemplate from "./component/AuthTemplate";

export default function Home() {
  const { data: session, isPending: isLoading } = authClient.useSession();
  const [activeForm, setActiveForm] = useState<"login" | "signup">("login");

  if (isLoading) return <Loading />;
  if (session) return <Signout />;

  return (
    <AuthTemplate>
      <div className="flex flex-col items-center w-full">
        {/* Toggle Buttons */}
        <div className="flex mb-6 bg-gray-800 rounded-full p-1">
          <button
            onClick={() => setActiveForm("login")}
            className={`px-6 py-2 rounded-full font-semibold transition ${
              activeForm === "login"
                ? "bg-blue-600 text-white shadow"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setActiveForm("signup")}
            className={`px-6 py-2 rounded-full font-semibold transition ${
              activeForm === "signup"
                ? "bg-blue-600 text-white shadow"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <div className="w-full">{activeForm === "login" ? <Signin /> : <Signup />}</div>
      </div>
    </AuthTemplate>
  );
}