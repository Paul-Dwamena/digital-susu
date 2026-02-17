import { useState } from "react";

export default function PayoutSetup() {
  const [form, setForm] = useState({
    method: "momo", // default
    network: "",
    momoNumber: "",
    bankName: "",
    accountNumber: "",
    accountName: "",
  });

  return (
    <div className="max-w-md mx-auto mb-10">
      {/* <h3 className="text-base font-semibold mb-4">Setup your payout account</h3> */}

      {/* Select payout method */}
      <div className="mb-4">
        <label className="block font-medium mb-2 text-sm">Payout Method</label>
        <select
          value={form.method}
          onChange={(e) => setForm({ ...form, method: e.target.value })}
          className="w-full border rounded-lg p-3"
        >
          <option value="momo">MoMo</option>
          <option value="bank">Bank</option>
        </select>
        <p className="text-gray-400 text-xs mt-1">
          Choose how you want to receive payouts
        </p>
      </div>

      {/* MoMo fields */}
      {form.method === "momo" && (
        <div className="space-y-4">
          <div>
            <label className="block font-medium mb-1 text-sm ">Network</label>
            <select
              value={form.network}
              onChange={(e) => setForm({ ...form, network: e.target.value })}
              className="w-full border rounded-lg p-3"
            >
              <option value="">Select Network</option>
              <option value="mtn">MTN</option>
              <option value="vodafone">Vodafone</option>
              <option value="airtel">AirtelTigo</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">MoMo Number</label>
            <input
              type="text"
              placeholder="Enter your MoMo number"
              value={form.momoNumber}
              onChange={(e) =>
                setForm({ ...form, momoNumber: e.target.value })
              }
              className="w-full border rounded-lg p-3"
            />
            <p className="text-gray-400 text-xs mt-1">
              Enter the mobile number linked to your MoMo wallet
            </p>
          </div>
        </div>
      )}

      {/* Bank fields */}
      {form.method === "bank" && (
        <div className="space-y-4">
          <div>
            <label className="block font-medium mb-1 text-sm">Bank Name</label>
            <input
              type="text"
              placeholder="Enter your bank name"
              value={form.bankName}
              onChange={(e) =>
                setForm({ ...form, bankName: e.target.value })
              }
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Account Number</label>
            <input
              type="text"
              placeholder="Enter your account number"
              value={form.accountNumber}
              onChange={(e) =>
                setForm({ ...form, accountNumber: e.target.value })
              }
              className="w-full border rounded-lg p-3"
            />
          </div>

          <div>
            <label className="block font-medium mb-1 text-sm">Account Name</label>
            <input
              type="text"
              placeholder="Enter account name"
              value={form.accountName}
              onChange={(e) =>
                setForm({ ...form, accountName: e.target.value })
              }
              className="w-full border rounded-lg p-3"
            />
            <p className="text-gray-400 text-xs mt-1">
              Name as registered with your bank
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
