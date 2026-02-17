// Login.tsx
import AuthLayout from "./AuthLayout";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";
import { Smartphone, Lock, Eye, EyeOff } from "lucide-react";



export default function Login() {
    const [phone, setPhone] = useState("");
    const [pin, setPin] = useState("");
    const navigate = useNavigate();
    const [showPin, setShowPin] = useState(false);


    return (
        <AuthLayout>
            <div className="w-full flex flex-col 
            
                md:items-start md:justify-center 
                p-6 md:p-10  md:text-left">

                <div className="mb-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-green-700">Digital Susu</h1>
                </div>

                {/* Welcome Text */}
                <div className="mb-6">
                    <h2 className="text-lg md:text-xl font-semibold  text-gray-600 mb-2">Sign in to Your Account</h2>
                    <p className="text-gray-500 text-xs md:text-xs ">
                        Manage your susu circle, collections and payout with ease,  Sign in to continue
                    </p>
                </div>

                {/* Form */}
                <div className="w-full md:max-w-md space-y-2">
                    <div className="flex flex-col">
                        <label htmlFor="phone" className="text-sm md:text-xs font-medium mb-1 text-gray-600">
                            Enter Phone Number
                        </label>
                        <div className="relative">
                            <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                            <input
                                id="phone"
                                type="tel"
                                placeholder="024 XXX XXXX"
                                className="w-full border rounded-lg p-3 pl-10"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Forgot Password */}
                    <div className="flex justify-end">
                        <Link
                            to="/forgot-password"
                            className="text-sm md:text-xs text-green-700 hover:underline"
                        >
                            Forgot Password?
                        </Link>
                    </div>

                    {/* PIN */}
                    <div className="flex flex-col">
                        <label htmlFor="pin" className="text-sm md:text-xs font-medium mb-1 text-gray-600">
                            Password
                        </label>
                        <div className="relative">
                            {/* Lock Icon */}
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                            <input
                                id="pin"
                                type={showPin ? "text" : "password"}
                                placeholder="Enter PIN"
                                className="w-full border rounded-lg p-3 pl-10 pr-10"
                                value={pin}
                                onChange={(e) => setPin(e.target.value)}
                            />

                            {/* Eye Icon */}
                            <button
                                type="button"
                                onClick={() => setShowPin(!showPin)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    {/* Login Button */}
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="w-full bg-green-700 text-white p-3 mt-2 rounded-lg font-semibold hover:bg-green-700 transition"
                    >
                        Login
                    </button>

                    {/* Signup Redirect */}
                    <div className="text-sm mt-2">
                        <span className="text-gray-600">Don’t have an account? </span>
                        <Link
                            to="/register"
                            className="text-green-700 font-semibold hover:underline"
                        >
                            Sign up
                        </Link>
                    </div>
                </div>
            </div>
        </AuthLayout >
    );
}
