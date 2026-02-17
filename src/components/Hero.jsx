// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section  className="text-[#0B6623] bg-[#E8F5E9] py-24 pt-24 px-6 text-center">
      {/* Main Heading */}
      <motion.h1 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-bold mb-6"
      >
        The Modern Way to Run Your Susu
      </motion.h1>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-xl md:text-2xl mb-6 max-w-3xl mx-auto"
      >
        Secure. Transparent. Trusted savings circles for friends, church groups,
        and communities. No more missed payments, confusion, or late contributions.
      </motion.p>

      {/* Additional Info */}
      

      {/* Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex justify-center gap-6 flex-wrap"
      >
        <button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#0B6623] text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:bg-green-700 transition"
        >
          Get Started
        </button>

        {/* <button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-[#0B6623] font-semibold px-8 py-4 rounded-2xl shadow-lg hover:bg-gray-100 transition"
        >
          Book a Demo
        </button> */}
      </motion.div>
    </section>
  );
}
