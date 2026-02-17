import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

const tabs = [
    {
        id: "church",
        title: "Church Groups",
        description:
            "Manage weekly or monthly contribution circles within your church community. Ensure transparency and trust for every member.",
        image:
            "https://images.unsplash.com/photo-1507692049790-de58290a4334?q=80&w=1200&auto=format&fit=crop",
    },

    {
        id: "teachers",
        title: "Teachers",
        description:
            "School staff and educators can organize contribution groups with clear rotation schedules and reliable payout tracking.",
        image:
            "https://www.ei-ie.org/image/sYtR9jAm7N7EJfmoD824PrQcEoBjXWVGWmo83znQ.jpg/card.jpg",
    },
    {
        id: "market",
        title: "Market Women & Men",
        description:
            "Perfect for traders and market groups who rely on trust-based savings circles. Track payments and payouts with complete transparency.",
        image:
            "https://image.okayafrica.com/1412829.webp?imageId=1412829&width=960&height=548&format=jpg",
    },

    {
        id: "friends",
        title: "Friends & Social Circles",
        description:
            "Organize savings with friends easily. Track contributions and rotate payouts without confusion or disputes.",
        image:
            "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1200&auto=format&fit=crop",
    },
    {
        id: "workplace",
        title: "Workplace Teams",
        description:
            "Run structured savings circles within your office or organization with automated tracking and reminders.",
        image:
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
    },
];


export default function WhoIsItFor() {
    const [activeTab, setActiveTab] = useState(tabs[0]);

    return (
        <section id="who-its-for" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-14">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
                        Who It's For
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Built for trusted groups who want structured, transparent, and stress-free savings.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2 rounded-full text-sm font-medium transition ${activeTab.id === tab.id
                                    ? "bg-[#0B6623] text-white"
                                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
                                }`}
                        >
                            {tab.title}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab.id}
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 40 }}
                            transition={{ duration: 0.4 }}
                        >
                            <img
                                src={activeTab.image}
                                alt={activeTab.title}
                                className="rounded-2xl shadow-xl w-full h-[350px] object-cover"
                            />
                        </motion.div>
                    </AnimatePresence>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab.id + "-text"}
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -40 }}
                            transition={{ duration: 0.4 }}
                        >
                            <h3 className="text-3xl font-bold text-gray-900 mb-6">
                                {activeTab.title}
                            </h3>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                {activeTab.description}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
