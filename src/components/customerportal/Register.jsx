import { useState } from "react";
import AuthLayout from "./AuthLayout";
import PayoutSetup from "./PayoutStep";
import { Smartphone, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";

export default function Register() {
    const [step, setStep] = useState(1);
    const [showPin, setShowPin] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [form, setForm] = useState({
        phone: "",
        otp: "",
        fullName: "",
        ghanaCard: "",
        momo: "",
        pin: "",
        password: "",
    });

    const goBack = () => {
        if (step > 1) setStep(step - 1);
    };

    return (
        <AuthLayout>
            <div className="w-full flex flex-col md:items-start md:justify-center p-6 md:p-10 md:text-left">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-3xl md:text-4xl font-bold text-green-700">
                        Digital Susu
                    </h1>
                </div>

                <div className="mb-6">
                    <h2 className="text-lg md:text-lg font-semibold text-gray-600 mb-2">
                        Create Your Account
                    </h2>
                    <p className="text-gray-500 text-xs">
                        Join a susu circle, manage collections and receive payouts securely.
                    </p>
                </div>

                <div className="w-full md:max-w-md space-y-4">

                    {/* STEP 1 — Phone */}
                    {step === 1 && (
                        <>
                            <div>
                                <label className="text-sm font-medium mb-1 text-gray-600 block">
                                    Phone Number
                                </label>

                                <div className="relative">
                                    <Smartphone
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="tel"
                                        placeholder="024 XXX XXXX"
                                        className="w-full border rounded-lg p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-green-600"
                                        value={form.phone}
                                        onChange={(e) =>
                                            setForm({ ...form, phone: e.target.value })
                                        }
                                    />
                                </div>
                            </div>

                            <button
                                onClick={() => setStep(2)}
                                className="w-full bg-green-700 text-white p-3 rounded-lg font-semibold"
                            >
                                Send OTP
                            </button>
                        </>
                    )}

                    {/* STEP 2 — OTP */}
                    {step === 2 && (
                        <>
                            <div>
                                <label className="text-sm font-medium mb-1 text-gray-600 block">
                                    Enter OTP
                                </label>
                                <input
                                    type="text"
                                    placeholder="123456"
                                    className="w-full border rounded-lg p-3"
                                    value={form.otp}
                                    onChange={(e) =>
                                        setForm({ ...form, otp: e.target.value })
                                    }
                                />
                            </div>

                            <button
                                onClick={() => setStep(3)}
                                className="w-full bg-green-700 text-white p-3 rounded-lg font-semibold"
                            >
                                Verify
                            </button>
                        </>
                    )}

                    {/* STEP 3 — Personal Info */}
                    {step === 3 && (
                        <>
                            <div>
                                <label className="text-sm font-medium mb-1 text-gray-600 block">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full border rounded-lg p-3"
                                    onChange={(e) =>
                                        setForm({ ...form, fullName: e.target.value })
                                    }
                                />
                            </div>

                            <div>
                                <label className="text-sm font-medium mb-1 text-gray-600 block">
                                    Ghana Card ID
                                </label>
                                <input
                                    type="text"
                                    placeholder="GHA-XXXXXXXXX-X"
                                    className="w-full border rounded-lg p-3"
                                    onChange={(e) =>
                                        setForm({ ...form, ghanaCard: e.target.value })
                                    }
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="text-sm font-medium mb-1 text-gray-600 block">
                                    Create Password
                                </label>

                                <div className="relative">
                                    <Lock
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter password"
                                        className="w-full border rounded-lg p-3 pl-10 pr-10"
                                        value={form.password}
                                        onChange={(e) =>
                                            setForm({ ...form, password: e.target.value })
                                        }
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            {/* PIN */}
                            <div>
                                <label className="text-sm font-medium mb-1 text-gray-600 block">
                                    Create 4-Digit PIN
                                </label>

                                <div className="relative">
                                    <Lock
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type={showPin ? "text" : "password"}
                                        maxLength={4}
                                        placeholder="••••"
                                        className="w-full border rounded-lg p-3 pl-10 pr-10"
                                        value={form.pin}
                                        onChange={(e) =>
                                            setForm({ ...form, pin: e.target.value })
                                        }
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPin(!showPin)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    >
                                        {showPin ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <button
                                onClick={() => setStep(4)}
                                className="w-full bg-green-700 text-white p-3 rounded-lg font-semibold"
                            >
                                Continue to payout account setup
                            </button>
                        </>
                    )}

                    {/* STEP 4 */}
                    {step === 4 && (
                        <>
                            <PayoutSetup />

                            <button  className="w-full bg-green-700 text-white p-3 rounded-lg font-semibold">
                                Complete Registration
                            </button>
                        </>
                    )}

                    {/* BACK BUTTON */}
                    {step > 1 && (
                        <button
                            onClick={goBack}
                            className="flex items-center gap-2 text-gray-500 text-sm mt-4 hover:text-gray-700"
                        >
                            <ArrowLeft size={18} />
                            Back
                        </button>
                    )}
                </div>
            </div>
        </AuthLayout>
    );
}
