import { Info, X } from "lucide-react";

export default function CredibilityModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-lg p-6 w-80 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 mb-3">
          <Info size={18} className="text-green-700" />
          <h3 className="text-lg font-semibold">Credibility Score</h3>
        </div>

        {/* Content */}
        <p className="text-gray-600 text-sm mb-2">
          Your score is based on:
        </p>
        <ul className="list-disc pl-5 text-gray-700 text-sm space-y-1">
          <li>Uploading your selfie and approval</li>
          <li>Timely payments to your Susu circle</li>
          <li>Number of active contributions</li>
          <li>Participation in multiple circles</li>
          <li>Consistency over the last 6 months</li>
          <li>Adherence to auto-debit settings</li>
        </ul>

        {/* Optional Close Button */}
        <button
          onClick={onClose}
          className="mt-4 w-full bg-green-700 text-white py-2 rounded-lg text-sm font-semibold hover:bg-green-800 transition"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
