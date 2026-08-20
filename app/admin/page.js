"use client";

import { useState } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { setUser } from "../store/features/userSlice";
import { useDispatch } from "react-redux";

export default function Admin() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [isSignUp, setIsSignUp] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async () => {
    if (!email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("/api/admin/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Sign In failed");
        return;
      }

      toast.success("Sign In successful");

      dispatch(
        setUser({
          user: data.user,
          isAdmin: true,
        })
      );

      localStorage.setItem("token", data.token);

      router.push("/admin/dashboard");
    } catch (error) {
      console.error("Error during Sign In:", error);
      toast.error("An error occurred. Please try again.");
    }
  };


  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-6">
        Admin Page
      </h1>

      {isSignUp ? (
        /* ================= SIGN UP ================= */
        <div className="flex flex-col justify-center space-y-4 w-80">
          <h2 className="text-2xl font-bold mb-2 text-center">
            Admin Sign Up
          </h2>

          <input
            type="text"
            placeholder="First Name"
            className="p-2 border rounded"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Last Name"
            className="p-2 border rounded"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleSignUp}
            className="bg-green-500 text-white p-2 rounded hover:bg-green-600 transition-colors"
          >
            Sign Up
          </button>

          <p className="text-sm text-gray-500 text-center">
            Already have an admin account?{" "}
            <span
              onClick={() => setIsSignUp(false)}
              className="text-blue-500 cursor-pointer hover:underline"
            >
              Sign In
            </span>
          </p>
        </div>
      ) : (
        /* ================= SIGN IN ================= */
        <div className="flex flex-col justify-center space-y-4 w-80">
          <h2 className="text-2xl font-bold mb-2 text-center">
            Admin Sign In
          </h2>

          <input
            type="email"
            placeholder="Email"
            className="p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="p-2 border rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleSignIn}
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
          >
            Sign In
          </button>

          {/* <p className="text-sm text-gray-500 text-center">
            {`Don't have an admin account?`}{" "}
            <span
              onClick={() => setIsSignUp(true)}
              className="text-blue-500 cursor-pointer hover:underline"
            >
              Sign Up
            </span>
          </p> */}
        </div>
      )}
    </div>
  );
}