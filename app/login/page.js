"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "../store/features/userSlice";
import { toast } from "react-hot-toast";
import LoginSpinner from "../components/Shimmers/LoginSpinner";
import { signIn } from "next-auth/react";
import Image from "next/image";

export default function AuthForm() {
  const router = useRouter();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const saveUser = (user) => {
    dispatch(setUser(user));
    setIsLoginForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { firstName, lastName, email, password, confirmPassword } = formData;
    if (
      !email ||
      !password ||
      (isLoginForm ? false : !firstName || !lastName || !confirmPassword)
    ) {
      setError("Please fill all required fields.");
      return;
    }

    try {
      if (isLoginForm) {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (res.ok) {
          saveUser(data.user);
          localStorage.setItem("token", data.token || "");
          toast.success("Logged in successfully!");
          router.push("/");
        } else {
          setError(data.message || "Failed to log in.");
        }
      } else if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      } else {
        const res = await fetch("/api/auth/signup", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
          }),
        });

        const data = await res.json();

        if (res.ok) {
          saveUser(data.user);
          localStorage.setItem("token", data.token || "");
          toast.success("Account created successfully!");
          router.push("/");
        } else {
          setError(data.message || "Failed to create account.");
        }
      }
      setLoading(false);
    } catch (err) {
      setError(
        err?.response?.data?.message || err.message || "Something went wrong."
      );
    }
    finally {
      setLoading(false);
    }
  };

  if(loading) {
    return (
      <LoginSpinner  />
    )
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h1
          className="text-3xl font-bold text-center text-gray-800 mb-2
                      border-b-2 rounded-b-full border-blue-500 pb-2 transition-all duration-300 hover:border-blue-600 hover:text-blue-600
                      focus:outline-none focus:ring-2 focus
                      :ring-blue-500 focus:border-blue-500
          "
        >
          {isLoginForm ? "Sign In" : "Sign Up"}
        </h1>
        {
          //width should be parent width
          isLoginForm ? (
            <p className="text-gray-600 text-center mb-6">
              Welcome back! Please enter your credentials to continue.
            </p>
          ) : (
            <p className="text-gray-600 text-center mb-6">
              Create a new account to get started.
            </p>
          )
        }

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLoginForm && (
            <div className="flex gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="w-1/2 px-4 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="w-1/2 px-4 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
            className="w-full px-4 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
            required
            className="w-full px-4 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {!isLoginForm && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
          {error && (
            <div className="text-red-600 text-sm text-center font-medium">
              ⚠️ {error}
            </div>
          )}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md font-semibold transition-all duration-200 shadow hover: cursor-pointer"
          >
            {isLoginForm ? "Sign In" : "Sign Up"}
          </button>
          <p
            className="text-sm text-center text-blue-600 hover:underline cursor-pointer transition"
            onClick={() => {
              setIsLoginForm(!isLoginForm);
              setError("");
            }}
          >
            {isLoginForm
              ? "Don't have an account? Sign Up"
              : "Already have an account? Sign In"}
          </p>
        </form>
          
        <div className="text-center my-4 text-gray-400">OR</div>

        <div className="flex items-center justify-center mt-6">
              <button
                type="button"
                onClick={() => signIn("google", { callbackUrl: "/" })}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md font-semibold hover:cursor-pointer"
              >
                Sign in with Google
              </button>
        </div>
      </div>
    </div>
  );
}