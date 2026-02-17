import React, { useRef } from "react";
import { Users, ShieldCheck, RefreshCw, Smartphone, Calculator } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion, useScroll, useTransform } from "framer-motion";

export default function Features() {
  const ref = useRef(null);

  // Tie animation to scroll within this section only
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1 0"],
  });

  const textScale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  // Feature steps including the new Credibility Score Calculator
  const features = [
    {
      icon: <Users className="w-6 h-6 text-green-600" />,
      title: "Create & Invite Members",
      desc: "Set up your contribution circle and invite trusted members in minutes.",
      bgColor: "bg-green-100",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
      title: "Secure Contributions",
      desc: "Members contribute via mobile money or bank transfer with full transaction tracking.",
      bgColor: "bg-blue-100",
    },
    {
      icon: <RefreshCw className="w-6 h-6 text-purple-600" />,
      title: "Automated Rotation",
      desc: "Payouts rotate automatically based on the schedule — no confusion or disputes.",
      bgColor: "bg-purple-100",
    },
    {
      icon: <Smartphone className="w-6 h-6 text-yellow-600" />,
      title: "Real-Time Notifications",
      desc: "Get instant reminders for contributions and payout confirmations.",
      bgColor: "bg-yellow-100",
    },
    {
      icon: <Calculator className="w-6 h-6 text-orange-600" />,
      title: "Credibility Score Calculator",
      desc: "Evaluate members’ contribution reliability and trustworthiness automatically.",
      bgColor: "bg-orange-100",
    },
  ];

  return (
    <motion.section
      ref={ref}
      className="py-20 bg-white overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left Content */}
        <motion.div
          style={{ scale: textScale, opacity: textOpacity }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            Run Your Susu the Smart Way
          </h2>

          <p className="text-md italic text-gray-600 text-left mb-6">
            “Transparent. Secure. Built for trusted community savings.”
          </p>

          <p className="text-gray-600 mb-6">
            DigitalSusu helps friends, church groups, teachers, market women & men manage contribution cycles with full visibility and zero confusion.
          </p>

          <button className="mt-6 px-6 py-3 bg-[#0B6623] text-white rounded-lg shadow hover:bg-green-700 transition">
            Start Now →
          </button>
        </motion.div>

        {/* Right Features */}
        <div className="space-y-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, type: "spring", duration: 0.8 }}
              viewport={{ once: false, amount: 0.3 }}
              className="flex items-start gap-4"
            >
              <div className={`p-3 rounded-xl ${feature.bgColor} flex items-center justify-center`}>
                {feature.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
