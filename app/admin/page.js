"use client";
import { useState } from "react";
import {toast} from "react-hot-toast";
import { useRouter } from 'next/navigation';
import { setUser } from "../store/features/userSlice";
import { useDispatch } from "react-redux";


export default function Admin() {
     const router = useRouter();
     const dispath = useDispatch();

    const [isSignUp, setIsSignUp] = useState(true);
    const[firstName, setFirstName] = useState("");
    const[lastName, setLastName] = useState("");
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");

    const handleSingUp = async () => {
        if (!firstName || !lastName || !email || !password) {
            alert("Please fill all fields");
            return;
        }
        try {
            const res = await fetch("/api/admin/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ firstName, lastName, email, password }),
            });

            if (res.ok) {
                const data = await res.json();
                toast.success("Sign Up successful");
                dispath(setUser(data.user));
                localStorage.setItem("token", data.token);
                setIsSignUp(false);
            } else {
                const errorData = await res.json();
                alert(errorData.message || "Sign Up failed");
            }
        } catch (error) {
            console.error("Error during Sign Up:", error);
            alert("An error occurred. Please try again.");
        }
    }

    const handleSignIn = async () => {
        if (!email || !password) {
            alert("Please fill all fields");
            return;
        }
        try {
            const res = await fetch("/api/admin/signin", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            if (res.ok) {
                const data = await res.json();
                toast.success("Sign In successful");
                // console.log("User data:", data.user);
                dispath(setUser(data.user));
                localStorage.setItem("token", data.token);
                router.push("/admin/dashboard"); 
            } else {
                const errorData = await res.json();
                alert(errorData.message || "Sign In failed");
            }
        } catch (error) {
            console.error("Error during Sign In:", error);
            alert("An error occurred. Please try again.");
        }
    };


    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-2xl font-bold mb-4">Admin Page</h1>
            
            {
                isSignUp ? (
                    
                    <div className="flex flex-col justify-center space-y-4">
                        <h1
                            className="text-2xl font-bold mb-4 flex flex-col items-center"
                            >Sign Up</h1>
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
                            onClick={() => handleSingUp()}
                            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
                        >
                            Sign Up
                        </button>
                        <p className="text-sm text-gray-500">
                            Already have an account?{" "}
                            <span
                                onClick={() => setIsSignUp(false)}
                                className="text-blue-500 cursor-pointer hover:underline"
                            >
                                Sign In
                            </span>
                        </p>
                    </div>
                ) : (
                    <div className="flex flex-col justify-center space-y-4">
                        <h1
                            className="text-2xl font-bold mb-4 flex flex-col items-center"
                            >Sign In</h1>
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
                            onClick={() => handleSignIn()}
                            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
                        >
                            Sign In
                        </button>
                        <p className="text-sm text-gray-500">
                            Don{"'"}t have an account?{" "}
                            <span
                                onClick={() => setIsSignUp(true)}
                                className="text-blue-500 cursor-pointer hover:underline"
                            >
                                Sign Up
                            </span>
                        </p>
                    </div>
                    
                )
            }
            
        </div>
    );
}