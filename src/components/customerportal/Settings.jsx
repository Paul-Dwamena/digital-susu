import { useState } from "react";
import {
    Lock, Key, User, Landmark, Smartphone, Mail, UploadCloud, Info, GlobeLock, PiggyBank, ArrowLeft
} from "lucide-react";
import { useNavigate } from "react-router-dom";


export default function SettingsPage() {
    const [activeTab, setActiveTab] = useState("security");
    const [pin, setPin] = useState("");
    const [newPin, setNewPin] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [momoNetwork, setMomoNetwork] = useState("");
    const [bankName, setBankName] = useState("");
    const [accountName, setAccountName] = useState("");
    const [payoutMethod, setPayoutMethod] = useState("momo");
    const [collectionMethod, setCollectionMethod] = useState("bank");
    const [collectionMomoNetwork, setCollectionMomoNetwork] = useState("");
    const [collectionBankName, setCollectionBankName] = useState("");
    const [collectionAccountName, setCollectionAccountName] = useState("");
    const navigate = useNavigate();
    const [payoutAccount, setPayoutAccount] = useState("");
    const [collectionAccount, setCollectionAccount] = useState("");
    const [personalInfo, setPersonalInfo] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
    });
    const [selfieUploaded, setSelfieUploaded] = useState(false);
    // eslint-disable-next-line no-unused-vars
    const [selfieApproved, setSelfieApproved] = useState(false);

    return (
        <div className=" bg-gray-100 sm:p-10">
            <div className="flex items-center gap-4 mb-2 justify-end">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-1 text-gray-600 hover:text-green-700"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

               
            </div>
             <h1 className="text-2xl font-bold">Settings</h1>

            {/* ======= Tabs ======= */}
            <div className="flex gap-4 border-b mb-2 mt-2">
                <button
                    onClick={() => setActiveTab("security")}
                    className={`py-2 font-medium ${activeTab === "security" ? "border-b-4 border-green-600 text-green-600" : "text-gray-600"}`}
                >
                    Security
                </button>
                <button
                    onClick={() => setActiveTab("account")}
                    className={`px-4 py-2 font-medium ${activeTab === "account" ? "border-b-4 border-green-600 text-green-600" : "text-gray-600"}`}
                >
                    Account Details
                </button>
                <button
                    onClick={() => setActiveTab("personal")}
                    className={`px-4 py-2 font-medium ${activeTab === "personal" ? "border-b-4 border-green-600 text-green-600" : "text-gray-600"}`}
                >
                    Personal Info
                </button>
            </div>

            {/* ======= Security Tab ======= */}
            {activeTab === "security" && (
                <div className="flex  flex-col">
                    {/* Set PIN */}
                    <form className=" mt-2 space-y-4 md:w-1/3">
                        <h2 className="text-base md:text-lg font-semibold mb-2">Set PIN</h2>
                        <div className="relative">
                            <Key size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="password"
                                placeholder="Old PIN"
                                value={pin}
                                onChange={(e) => setPin(e.target.value)}
                                className="pl-10 pr-4 py-2 border rounded-lg w-full"
                            />
                        </div>
                        <div className="relative">
                            <Key size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="password"
                                placeholder="New PIN"
                                value={newPin}
                                onChange={(e) => setNewPin(e.target.value)}
                                className="pl-10 pr-4 py-2 border rounded-lg w-full"
                            />
                        </div>
                        <button className="bg-green-700 text-white px-4 py-2 text-sm md:text-base rounded-lg">Update PIN</button>
                    </form>

                    {/* Set Password */}
                    <form className="space-y-4 md:w-1/3 mt-5 ">
                        <h2 className="text-base md:text-lg font-semibold mb-4">Set Password</h2>
                        <div className="relative">
                            <Lock size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="password"
                                placeholder="New Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="pl-10 pr-4 py-2 border rounded-lg w-full"
                            />
                        </div>
                        <div className="relative">
                            <Lock size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="password"
                                placeholder="Confirm Password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="pl-10 pr-4 py-2 border rounded-lg w-full"
                            />
                        </div>
                        <button className="bg-green-700 text-white text-sm md:text-base px-4 py-2 rounded-lg">Update Password</button>
                    </form>
                </div>
            )}


            {/* ======= Account Details Tab ======= */}
            {activeTab === "account" && (
                <div className="space-y-8 md:w-1/3">
                    {/* Payout Account */}
                    <form className="py-4 space-y-4">
                        <h2 className="md:text-lg font-semibold mb-2">Set Payout Account</h2>

                        {/* Toggle Buttons */}
                        <div className="flex gap-4 mb-2">
                            <button
                                type="button"
                                className={`text-sm md:text-base px-4 py-2 rounded-lg border ${payoutMethod === "momo"
                                    ? "bg-green-100 border-green-600"
                                    : "bg-white border-gray-300"
                                    }`}
                                onClick={() => setPayoutMethod("momo")}
                            >
                                Mobile Money
                            </button>

                            <button
                                type="button"
                                className={`text-sm md:text-base px-4 py-2 rounded-lg border ${payoutMethod === "bank"
                                    ? "bg-green-100 border-green-600"
                                    : "bg-white border-gray-300"
                                    }`}
                                onClick={() => setPayoutMethod("bank")}
                            >
                                Bank
                            </button>
                        </div>

                        {/* ================= MOMO FORM ================= */}
                        {payoutMethod === "momo" && (
                            <>
                                {/* Network */}
                                <div className="relative">
                                    <GlobeLock size={18} className="absolute left-3 top-3 text-gray-400" />
                                    <select
                                        value={momoNetwork}
                                        onChange={(e) => setMomoNetwork(e.target.value)}
                                        className="pl-10 pr-4 py-2 border rounded-lg w-full bg-white"
                                    >
                                        <option value="">Select Network</option>
                                        <option value="MTN">MTN</option>
                                        <option value="Telecel">Telecel</option>
                                        <option value="AirtelTigo">AirtelTigo</option>
                                    </select>
                                </div>

                                {/* Mobile Number */}
                                <div className="relative">
                                    <Smartphone size={18} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Mobile Number"
                                        value={payoutAccount}
                                        onChange={(e) => setPayoutAccount(e.target.value)}
                                        className="pl-10 pr-4 py-2 border rounded-lg w-full"
                                    />
                                </div>
                            </>
                        )}

                        {/* ================= BANK FORM ================= */}
                        {payoutMethod === "bank" && (
                            <>
                                {/* Bank Name */}
                                <div className="relative">
                                    <PiggyBank size={18} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Bank Name"
                                        value={bankName}
                                        onChange={(e) => setBankName(e.target.value)}
                                        className="pl-10 pr-4 py-2 border rounded-lg w-full"
                                    />
                                </div>

                                {/* Account Number */}
                                <div className="relative">
                                    <Landmark size={18} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Account Number"
                                        value={payoutAccount}
                                        onChange={(e) => setPayoutAccount(e.target.value)}
                                        className="pl-10 pr-4 py-2 border rounded-lg w-full"
                                    />
                                </div>

                                {/* Account Name */}
                                <div className="relative">
                                    <User size={18} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Account Name"
                                        value={accountName}
                                        onChange={(e) => setAccountName(e.target.value)}
                                        className="pl-10 pr-4 py-2 border rounded-lg w-full"
                                    />
                                </div>
                            </>
                        )}

                        <button className="bg-green-700 text-sm md:text-base text-white px-4 py-2 rounded-lg">
                            Save Payout Account
                        </button>
                    </form>


                    {/* Collection Account */}
                    {/* ================= COLLECTION ACCOUNT ================= */}
                    <form className="space-y-4">
                        <h2 className="md:text-lg font-semibold mb-2">
                            Set Collection Account
                        </h2>

                        {/* Toggle Buttons */}
                        <div className="flex gap-4 mb-2">
                            <button
                                type="button"
                                className={`text-sm md:text-base px-4 py-2 rounded-lg border ${collectionMethod === "momo"
                                    ? "bg-green-100 border-green-600"
                                    : "bg-white border-gray-300"
                                    }`}
                                onClick={() => setCollectionMethod("momo")}
                            >
                                Mobile Money
                            </button>

                            <button
                                type="button"
                                className={`text-sm md:text-base px-4 py-2 rounded-lg border ${collectionMethod === "bank"
                                    ? "bg-green-100 border-green-600"
                                    : "bg-white border-gray-300"
                                    }`}
                                onClick={() => setCollectionMethod("bank")}
                            >
                                Bank
                            </button>
                        </div>

                        {/* ================= MOMO FORM ================= */}
                        {collectionMethod === "momo" && (
                            <>
                                {/* Network */}
                                <div className="relative">
                                    <GlobeLock size={18} className="absolute left-3 top-3 text-gray-400" />
                                    <select
                                        value={collectionMomoNetwork}
                                        onChange={(e) => setCollectionMomoNetwork(e.target.value)}
                                        className="pl-10 pr-4 py-2 border rounded-lg w-full bg-white"
                                    >
                                        <option value="">Select Network</option>
                                        <option value="MTN">MTN</option>
                                        <option value="Telecel">Telecel</option>
                                        <option value="AirtelTigo">AirtelTigo</option>
                                    </select>
                                </div>

                                {/* Mobile Number */}
                                <div className="relative">
                                    <Smartphone size={18} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Mobile Number"
                                        value={collectionAccount}
                                        onChange={(e) => setCollectionAccount(e.target.value)}
                                        className="pl-10 pr-4 py-2 border rounded-lg w-full"
                                    />
                                </div>
                            </>
                        )}

                        {/* ================= BANK FORM ================= */}
                        {collectionMethod === "bank" && (
                            <>
                                {/* Bank Name */}
                                <div className="relative">
                                    <PiggyBank size={18} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Bank Name"
                                        value={collectionBankName}
                                        onChange={(e) => setCollectionBankName(e.target.value)}
                                        className="pl-10 pr-4 py-2 border rounded-lg w-full"
                                    />
                                </div>

                                {/* Account Number */}
                                <div className="relative">
                                    <Landmark size={18} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Account Number"
                                        value={collectionAccount}
                                        onChange={(e) => setCollectionAccount(e.target.value)}
                                        className="pl-10 pr-4 py-2 border rounded-lg w-full"
                                    />
                                </div>

                                {/* Account Name */}
                                <div className="relative">
                                    <User size={18} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Account Name"
                                        value={collectionAccountName}
                                        onChange={(e) => setCollectionAccountName(e.target.value)}
                                        className="pl-10 pr-4 py-2 border rounded-lg w-full"
                                    />
                                </div>
                            </>
                        )}

                        <p className="text-gray-500 md:text-sm text-xs flex items-center gap-1">
                            <Info size={16} /> Enables auto debit and may increase credibility score
                        </p>

                        <button className="bg-green-700 text-white text-sm md:text-base px-4 py-2 rounded-lg">
                            Save Collection Account
                        </button>
                    </form>

                </div>
            )}

            {/* ======= Personal Info Tab ======= */}
            {activeTab === "personal" && (
                <div className="space-y-8 md:w-1/3 md:mt-4">
                    <form className="space-y-4">
                        <h2 className="md:text-lg font-semibold mb-4">Personal Information</h2>

                        <div className="relative">
                            <User size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="text"
                                placeholder="First Name"
                                value={personalInfo.firstName}
                                onChange={(e) => setPersonalInfo({ ...personalInfo, firstName: e.target.value })}
                                className="pl-10 pr-4 py-2 border rounded-lg w-full"
                            />
                        </div>
                        <div className="relative">
                            <User size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Last Name"
                                value={personalInfo.lastName}
                                onChange={(e) => setPersonalInfo({ ...personalInfo, lastName: e.target.value })}
                                className="pl-10 pr-4 py-2 border rounded-lg w-full"
                            />
                        </div>
                        <div className="relative">
                            <Mail size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="email"
                                placeholder="Email"
                                value={personalInfo.email}
                                onChange={(e) => setPersonalInfo({ ...personalInfo, email: e.target.value })}
                                className="pl-10 pr-4 py-2 border rounded-lg w-full"
                            />
                        </div>
                        <div className="relative">
                            <Smartphone size={18} className="absolute left-3 top-3 text-gray-400" />
                            <input
                                type="tel"
                                placeholder="Phone"
                                value={personalInfo.phone}
                                onChange={(e) => setPersonalInfo({ ...personalInfo, phone: e.target.value })}
                                className="pl-10 pr-4 py-2 border rounded-lg w-full"
                            />
                        </div>

                        {/* Selfie Upload */}
                        <div className="flex items-center gap-4">
                            <label className="flex items-center gap-2 text-sm md:text-base bg-gray-100  py-2 rounded-lg cursor-pointer">
                                <UploadCloud size={18} /> Upload Selfie
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={() => setSelfieUploaded(true)}
                                />
                            </label>
                            {selfieUploaded && (
                                <span className={`text-sm px-2 py-1 rounded-full ${selfieApproved ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                                    {selfieApproved ? "Approved" : "Uploaded"}
                                </span>
                            )}

                        </div>
                        <p className="text-gray-500 md:text-sm text-xs flex items-center gap-1">
                            <Info size={16} /> Uploading selfie and approvalmay increase credibility score
                        </p>

                        <button className="bg-green-700 text-sm md:text-base text-white px-4 py-2 rounded-lg">Save Personal Info</button>
                    </form>
                </div>
            )}
        </div>
    );
}
