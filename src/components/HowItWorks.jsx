// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaUsers, FaHandHoldingUsd, FaMoneyCheckAlt } from "react-icons/fa";

const steps = [
  {
    icon: <FaUsers className="w-8 h-8 text-white" />,
    title: "Create Your Circle",
    desc: "Invite your friends, church members, or community group to start a trusted contribution circle.",
    bgColor: "bg-green-600",
  },
  {
    icon: <FaHandHoldingUsd className="w-8 h-8 text-white" />,
    title: "Contribute Securely",
    desc: "Members make contributions via mobile money or bank transfer safely, with real-time tracking.",
    bgColor: "bg-blue-500",
  },
  {
    icon: <FaMoneyCheckAlt className="w-8 h-8 text-white" />,
    title: "Receive Payouts",
    desc: "Payouts are automated and sent directly to the designated member's account on schedule.",
    bgColor: "bg-yellow-500",
  },
];

export default function Steps() {
  return (
    <section id="how-it-works" className="py-20 bg-gray-50 px-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">How it works</h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg md:text-md">
          DigitalSusu makes running contribution circles easy, transparent, and secure for everyone.
        </p>
      </div>

      {/* Steps Grid */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="bg-gray-100 p-8 rounded-md shadow-md flex flex-col items-center text-center"
          >
            {/* Icon with colored circular background */}
            <div className={`p-4 mb-4 rounded-xl ${step.bgColor} flex items-center justify-center`}>
              {step.icon}
            </div>

            <h3 className="font-semibold text-2xl md:text-xl mb-3">{step.title}</h3>
            <p className="text-gray-600">{step.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
