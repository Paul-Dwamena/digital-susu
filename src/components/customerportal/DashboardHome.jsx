// components/customerportal/DashboardHome.jsx
import { useState, useEffect } from "react";
import { Eye, Edit3, Upload, Info, Plus, Search } from "lucide-react";
import DashboardSkeleton from "./DashboardSkeleton";
import Modal from "./Modal";
import CredibilityModal from "./CredibilityModal";

export default function DashboardHome() {
    const [loading, setLoading] = useState(true);
    const [selectedCircle, setSelectedCircle] = useState(null);
    const [showCredibilityModal, setShowCredibilityModal] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 1000);
        return () => clearTimeout(timer);
    }, []);

    if (loading) return <DashboardSkeleton />;

    const circles = [
        {
            id: 1,
            name: "Market Women",
            members: [
                { id: 1, name: "Jerome", paid: true },
                { id: 2, name: "Ama", paid: false },
                { id: 3, name: "Abena", paid: true },
                { id: 4, name: "Akua", paid: true },
            ],
            frequency: "Weekly",
            nextPayout: "2026-02-20",
            amount: 250,
            collected: 750,
            totalPool: 1000,
            active: true,
            countdown: "3d 5h",
            payoutMethod: "Random",
            gracePeriod: 2,
            autoDebit: true,
            contributions: [
                { date: "2026-02-01", member: "Jerome", amount: 250, paid: true },
                { date: "2026-02-01", member: "Ama", amount: 250, paid: false },
            ],
            payouts: [
                { date: "2026-02-20", amount: 500, recipient: "Jerome" },
                { date: "2026-02-27", amount: 500, recipient: "Ama" },
            ],
        },
        {
            id: 2,
            name: "Drivers Union",
            members: [
                { id: 5, name: "Albert", paid: false },
                { id: 6, name: "Kwame", paid: true },
                { id: 7, name: "Kofi", paid: false },
            ],
            frequency: "Monthly",
            nextPayout: "2026-02-28",
            amount: 500,
            collected: 500,
            totalPool: 1500,
            active: false,
            countdown: "12d 2h",
            payoutMethod: "Fixed",
            gracePeriod: 3,
            autoDebit: false,
            contributions: [
                { date: "2026-02-01", member: "Albert", amount: 500, paid: false },
            ],
            payouts: [
                { date: "2026-02-28", amount: 750, recipient: "Kwame" },
            ],
        },
    ];

    const openCircleModal = (circle) => setSelectedCircle(circle);

    return (
        <>
            {/* Welcome Section */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between md:mb-8 mb-4 gap-4">
                <div>
                    <h2 className="md:text-2xl text-xl font-semibold">Welcome back, Paul 👋</h2>
                    <p className="text-gray-500 md:text-base text-sm">Here's your Susu performance today.</p>
                </div>

                {/* Credibility Score */}
                <div className="flex flex-col items-start sm:items-end relative">
                    <div className="flex items-center gap-1">
                        <span className="text-gray-500 text-sm">Credibility Score</span>
                        <Info
                            size={16}
                            className="text-gray-400 cursor-pointer hover:text-gray-600"
                            onClick={() => setShowCredibilityModal(true)}
                        />
                    </div>
                    <span className="md:text-lg font-bold text-green-600">92%</span>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-6 md:mb-10 mb-5">
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <p className="text-gray-500 mb-2">My Circles</p>
                    <h3 className="md:text-3xl text-lg font-bold">128</h3>
                    <span className="text-green-600 text-sm">+4.2%</span>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <p className="text-gray-500 mb-2">Total Contributions</p>
                    <h3 className="md:text-3xl text-lg font-bold">₵89,582.00</h3>
                    <span className="text-green-600 text-sm">+2.1%</span>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm">
                    <p className="text-gray-500 mb-2">Total Payouts</p>
                    <h3 className="md:text-3xl text-lg font-bold">₵49,497.00</h3>
                    <span className="text-red-500 text-sm">-1.2%</span>
                </div>
            </div>
            <h2 className="md:text-xl text-lg p-1 font-semibold mb-2">My Circles</h2>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2 md:gap-4"> <div className="relative w-full sm:w-96"> <Search size={18} className="absolute left-3 top-2.5 text-gray-400" /> <input className="pl-10 pr-4 py-2 border rounded-lg bg-white w-full" placeholder="Search circles..." /> </div> <button className="flex items-center gap-2 bg-gray-800 text-white px-5 py-2 rounded-xl w-full sm:w-auto justify-center text-sm md:text-base"> <Plus size={16} /> New Circle </button> </div>

            {/* Table */}

            <div className="overflow-x-auto bg-white md:rounded-2xl rounded-xl shadow-sm">
                <table className="min-w-[700px] w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 md:text-sm text-xs">
                        <tr>
                            <th className="p-4">Circle Name</th>
                            <th className="p-4">Members</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4">Frequency</th>
                            <th className="p-4">Next Payout</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-700">
                        {circles.map((circle) => (
                            <tr key={circle.id} className="border-t hover:bg-gray-50 text-xs md:text-base">
                                <td className="p-4 font-medium">{circle.name}</td>
                                <td className="p-4">{circle.members.length}</td>
                                <td className="p-4">₵{circle.amount}</td>
                                <td className="p-4">{circle.frequency}</td>
                                <td className="p-4">{circle.nextPayout}</td>
                                <td className="p-4">
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs ${circle.active
                                            ? "bg-green-100 text-green-700"
                                            : "bg-gray-200 text-gray-700"
                                            }`}
                                    >
                                        {circle.active ? "Active" : "Inactive"}
                                    </span>
                                </td>
                                <td className="text-right">
                                    <div className="flex justify-end items-center gap-4 md:gap-3 mr-2">
                                        <Eye
                                            size={16}
                                            className="text-indigo-600 cursor-pointer hover:text-indigo-800"
                                            onClick={() => openCircleModal(circle)}
                                        />
                                        <Edit3 size={16} className="text-yellow-600 cursor-pointer hover:text-yellow-800" />
                                        <Upload size={16} className="text-green-600 cursor-pointer hover:text-green-800" />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Circle Modal */}

            {selectedCircle && (
                <Modal onClose={() => setSelectedCircle(null)}>
                    <div className="max-w-4xl mx-auto space-y-6">

                        {/* Title */}
                        <h3 className="text-2xl font-semibold">
                            {selectedCircle.name} Circle - Details
                        </h3>

                        {/* ================= MEMBERS LIST ================= */}
                        <div>
                            <h4 className="font-medium mb-2">
                                Members ({selectedCircle.members.length})
                            </h4>

                            <ul className="list-disc pl-5 space-y-1">
                                {selectedCircle.members.map((m) => (
                                    <li key={m.id}>
                                        {m.name}
                                        <span
                                            className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${m.paid
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {m.paid ? "Paid" : "Pending"}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* ================= TOTAL POOL & PROGRESS ================= */}
                        <div className="bg-gray-50 p-4 rounded-xl">
                            <div className="flex justify-between mb-2 flex-wrap gap-2">
                                <span>Total Pool: ₵{selectedCircle.totalPool}</span>
                                <span>Collected: ₵{selectedCircle.collected || 0}</span>
                            </div>

                            <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
                                <div
                                    className="h-4 bg-green-600 transition-all"
                                    style={{
                                        width: `${Math.min(
                                            ((selectedCircle.collected || 0) /
                                                selectedCircle.totalPool) *
                                            100,
                                            100
                                        )}%`,
                                    }}
                                />
                            </div>
                        </div>

                        {/* ================= CONTRIBUTION SETTINGS ================= */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <p>
                                Contribution Amount:{" "}
                                <span className="font-semibold">
                                    ₵{selectedCircle.amount}
                                </span>
                            </p>

                            <p>
                                Frequency:{" "}
                                <span className="font-semibold">
                                    {selectedCircle.frequency}
                                </span>
                            </p>

                            <p>
                                Number of Members:{" "}
                                <span className="font-semibold">
                                    {selectedCircle.members.length}
                                </span>
                            </p>

                            <p>
                                Payout Method:{" "}
                                <span className="font-semibold">
                                    {selectedCircle.payoutMethod}
                                </span>
                            </p>

                            <p>
                                Grace Period:{" "}
                                <span className="font-semibold">
                                    {selectedCircle.gracePeriod} days
                                </span>
                            </p>

                            <p>
                                Auto-debit:{" "}
                                <span className="font-semibold">
                                    {selectedCircle.autoDebit ? "Yes" : "No"}
                                </span>
                            </p>
                        </div>

                        {/* ================= CONTRIBUTION SCHEDULE ================= */}
                        <div className="overflow-x-auto">
                            <h4 className="font-semibold mb-2">
                                Contribution Schedule
                            </h4>

                            <div className="rounded-xl border overflow-hidden">
                                <table className="min-w-[600px] w-full text-left">
                                    <thead className="bg-gray-100 text-gray-600 text-sm">
                                        <tr>
                                            <th className="p-3 border-b">Date</th>
                                            <th className="p-3 border-b">Member</th>
                                            <th className="p-3 border-b">Amount</th>
                                            <th className="p-3 border-b">Status</th>
                                        </tr>
                                    </thead>

                                    <tbody className="text-gray-700 text-sm ">
                                        {selectedCircle.contributions?.map((c, idx) => (
                                            <tr key={idx} className="hover:bg-gray-50">
                                                <td className="p-3 border-b">{c.date}</td>
                                                <td className="p-3 border-b">{c.member}</td>
                                                <td className="p-3 border-b">₵{c.amount}</td>
                                                <td className="p-3 border-b">
                                                    <span
                                                        className={`px-2 py-1 rounded-full text-xs font-semibold ${c.paid
                                                            ? "bg-green-100 text-green-700"
                                                            : "bg-red-100 text-red-700"
                                                            }`}
                                                    >
                                                        {c.paid ? "Paid" : "Pending"}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* ================= PAYOUT SCHEDULE ================= */}
                        <div className="overflow-x-auto">
                            <h4 className="font-semibold mb-2">
                                Payout Schedule
                            </h4>

                            <div className="rounded-xl border overflow-hidden">
                                <table className="min-w-[600px] w-full text-left">
                                    <thead className="bg-gray-100 text-gray-600 text-sm">
                                        <tr>
                                            <th className="p-3 border-b">Date</th>
                                            <th className="p-3 border-b">Amount</th>
                                            <th className="p-3 border-b">Recipient</th>
                                        </tr>
                                    </thead>

                                    <tbody className="text-gray-700 text-sm">
                                        {selectedCircle.payouts?.map((p, idx) => (
                                            <tr key={idx} className="hover:bg-gray-50">
                                                <td className="p-3 border-b">{p.date}</td>
                                                <td className="p-3 border-b">₵{p.amount}</td>
                                                <td className="p-3 border-b">{p.recipient}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </Modal>
            )}


            <CredibilityModal
                isOpen={showCredibilityModal}
                onClose={() => setShowCredibilityModal(false)}
            />
        </>
    );
}
