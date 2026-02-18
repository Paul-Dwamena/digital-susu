import { useState, useEffect } from "react";
import {
    Crown,
    Lock,
    Globe,
    ShieldCheck,
    X,
} from "lucide-react";
import CirclePageSkeleton from "./CirclePageSkeleton";
import { useNavigate } from "react-router-dom";

export default function CirclesPage() {
    const navigate = useNavigate();
    const [selectedCircle, setSelectedCircle] = useState(null);
    const [circleType, setCircleType] = useState("");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    // Lock background scroll when modal open (mobile)
    useEffect(() => {
        if (selectedCircle) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [selectedCircle]);


    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);


    const circles = [
        {
            id: 1,
            name: "Premium Gold Circle",
            type: "premium",
            members: 12,
            pool: 50000,
            amount: 2000,
            frequency: "Monthly",
            payoutMethod: "Bank Transfer",
            gracePeriod: 3,
            autoDebit: true,
            startDate: "2026-01-01",
            endDate: "2026-12-01",
            status: "open",
        },
        {
            id: 2,
            name: "Executive Private",
            type: "private",
            members: 8,
            pool: 12000,
            amount: 1500,
            frequency: "Weekly",
            payoutMethod: "Mobile Money",
            gracePeriod: 2,
            autoDebit: false,
            startDate: "2026-02-01",
            endDate: "2026-08-01",
            status: "in-progress",
        },
        {
            id: 3,
            name: "Market Women Public",
            type: "public",
            members: 20,
            pool: 8000,
            amount: 500,
            frequency: "Weekly",
            payoutMethod: "Mobile Money",
            gracePeriod: 5,
            autoDebit: false,
            startDate: "2026-03-01",
            endDate: "2026-10-01",
            status: "open",
        },
        {
            id: 4,
            name: "Elite Secure Premium",
            type: "premium",
            members: 10,
            pool: 40000,
            amount: 3000,
            frequency: "Monthly",
            payoutMethod: "Bank Transfer",
            gracePeriod: 3,
            autoDebit: true,
            startDate: "2026-01-15",
            endDate: "2026-11-15",
            status: "completed",
        },

    ];
    const totalPremium = circles.filter(c => c.type === "premium").length;
    const totalPrivate = circles.filter(c => c.type === "private").length;
    const totalPublic = circles.filter(c => c.type === "public").length;

    const filtered = circles.filter(
        (c) =>
            (circleType ? c.type === circleType : true) &&
            c.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return <CirclePageSkeleton />;
    }

    return (


        <div className="h-full flex flex-col md:p-6">

            {/* TOP SECTION */}
            <div className="space-y-6 shrink-0">

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <StatCard label="Total Circles" value={circles.length} />
                    <StatCard label="Premium" value={totalPremium} />
                    <StatCard label="Private" value={totalPrivate} />
                    <StatCard label="Public" value={totalPublic} />
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm flex flex-wrap gap-4 items-center justify-between">

                    <div className="flex gap-4">
                        <select
                            value={circleType}
                            onChange={(e) => setCircleType(e.target.value)}
                            className="border px-3 py-2 rounded-lg text-sm"
                        >
                            <option value="">All Types</option>
                            <option value="premium">Premium</option>
                            <option value="private">Private</option>
                            <option value="public">Public</option>
                        </select>

                        <input
                            type="text"
                            placeholder="Search circles..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="border px-3 py-2 rounded-lg w-full md:w-64 text-sm"
                        />
                    </div>

                    <button
                        onClick={() => navigate("/dashboard/circles/new")}
                        className="bg-black text-white px-4 py-2 rounded-lg text-sm"
                    >
                        + Create Circle
                    </button>
                </div>
            </div>

            {/* MAIN CONTENT */}
            <div className="flex gap-6 flex-1 mt-6 overflow-hidden">

                {/* GRID */}
                <div
                    className={`${selectedCircle ? "w-full lg:w-[70%]" : "w-full"
                        } overflow-y-auto pr-2`}
                >
                    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filtered.map(circle => (
                            <div
                                key={circle.id}
                                onClick={() => setSelectedCircle(circle)}
                                className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition relative cursor-pointer"
                            >
                                <StatusBadge status={circle.status} />
                                <TypeBadge type={circle.type} />

                                <h3 className="font-medium text-sm mt-6">
                                    {circle.name}
                                </h3>

                                <div className="text-xs text-gray-500 mt-1">
                                    {circle.startDate} → {circle.endDate}
                                </div>

                                <div className="mt-3 text-xs space-y-1">
                                    <p>Contribution: ₵{circle.amount}</p>
                                    <p>Frequency: {circle.frequency}</p>
                                    <p>Members: {circle.members}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* DESKTOP SIDE PANEL */}
                {selectedCircle && (
                    <div className="hidden lg:block w-[30%] bg-white rounded-xl shadow-sm p-6 overflow-y-auto">
                        <CircleDetails
                            circle={selectedCircle}
                            onClose={() => setSelectedCircle(null)}
                        />
                    </div>
                )}
            </div>

            {/* MOBILE MODAL */}
            {selectedCircle && (
                <div className="lg:hidden fixed inset-0 z-50">

                    {/* Backdrop */}
                    <div
                        onClick={() => setSelectedCircle(null)}
                        className="absolute inset-0 bg-black/40"
                    />

                    {/* Bottom Sheet */}
                    <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl p-6 max-h-[85vh] overflow-y-auto animate-slideUp">
                        <CircleDetails
                            circle={selectedCircle}
                            onClose={() => setSelectedCircle(null)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

/* ================= DETAILS COMPONENT ================= */

function CircleDetails({ circle, onClose }) {
    return (
        <>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">{circle.name}</h3>
                <button onClick={onClose}>
                    <X size={18} />
                </button>
            </div>

            <div className="space-y-3 text-sm">
                <DetailRow label="Status" value={circle.status} />
                <DetailRow label="Start Date" value={circle.startDate} />
                <DetailRow label="End Date" value={circle.endDate} />
                <DetailRow label="Contribution" value={`₵${circle.amount}`} />
                <DetailRow label="Frequency" value={circle.frequency} />
                <DetailRow label="Payout Method" value={circle.payoutMethod} />
                <DetailRow label="Grace Period" value={`${circle.gracePeriod} days`} />
                <DetailRow label="Auto Debit" value={circle.autoDebit ? "Yes" : "No"} />

                <InfoBox title="Contribution Rules">
                    Late payment beyond grace period triggers penalty.
                    3 missed payments = removal.
                </InfoBox>

                <InfoBox title="Payout Rules">
                    Payout order determined at circle creation.
                    Premium circles are insurance-backed.
                </InfoBox>

                <TypeBenefits type={circle.type} />
            </div>
        </>
    );
}

/* ================= SMALL COMPONENTS ================= */

function StatCard({ label, value }) {
    return (
        <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">{label}</p>
            <h2 className="text-lg font-semibold mt-1">{value}</h2>
        </div>
    );
}

function DetailRow({ label, value }) {
    return (
        <div className="flex justify-between text-xs">
            <span className="text-gray-500">{label}</span>
            <span className="capitalize font-medium">{value}</span>
        </div>
    );
}

function StatusBadge({ status }) {
    const styles = {
        open: "bg-green-100 text-green-700",
        "in-progress": "bg-orange-100 text-orange-700",
        completed: "bg-gray-200 text-gray-600",
    };

    return (
        <div className={`absolute top-3 left-3 text-xs px-2 py-1 rounded-full ${styles[status]}`}>
            {status}
        </div>
    );
}

function TypeBadge({ type }) {
    return (
        <div className="absolute top-3 right-3 text-xs flex items-center gap-1 capitalize">
            {type === "premium" && <><Crown size={12} /> Premium</>}
            {type === "private" && <><Lock size={12} /> Private</>}
            {type === "public" && <><Globe size={12} /> Public</>}
        </div>
    );
}

function InfoBox({ title, children }) {
    return (
        <div className="bg-gray-50 p-3 rounded-lg text-xs">
            <p className="font-semibold mb-1">{title}</p>
            <p>{children}</p>
        </div>
    );
}

function TypeBenefits({ type }) {
    if (type === "premium") {
        return (
            <div className="bg-yellow-50 border border-yellow-100 p-3 rounded-lg text-xs space-y-1">
                <p className="font-semibold flex items-center gap-1">
                    <ShieldCheck size={14} /> Premium Benefits
                </p>
                <p>Insurance-backed contributions</p>
                <p>99.99% payout assurance</p>
                <p>Automated collection system</p>
                <p>Priority dispute resolution</p>
            </div>
        );
    }

    if (type === "private") {
        return (
            <div className="bg-gray-100 p-3 rounded-lg text-xs">
                <p className="font-semibold">Private Circle Notice</p>
                Invite-only group. Admin approval required.
            </div>
        );
    }

    if (type === "public") {
        return (
            <div className="bg-blue-50 p-3 rounded-lg text-xs">
                <p className="font-semibold">Public Circle Notice</p>
                Open to join. Perform due diligence.
            </div>
        );
    }

    return null;
}
