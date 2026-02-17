/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ama Mensah",
    role: "Treasurer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    quote:
      "DigitalSusu made managing our church contribution circle effortless. Everyone knows exactly when to pay and payouts are seamless!",
  },
  // {
  //   name: "Kwame Boateng",

  //   image: "https://randomuser.me/api/portraits/men/46.jpg",
  //   quote:
  //     "No more missed contributions or confusion. Our group now trusts the app completely for our weekly savings circle.",
  // },
  {
    name: "Esi Ofori",
    role: "Member",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    quote:
      "I love how easy it is to track contributions and see who has paid. Our friends group has never been this organized!",
  },
  {
    name: "Michael Asante",
    role: "Circle Leader",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    quote:
      "Setting up a collection circle for our team was simple. The automatic notifications ensure everyone contributes on time.",
  },
];

const getInitials = (name) => {
  const names = name.split(" ");
  return names.length > 1
    ? names[0][0]
    : names[0][0];
};


const CustomerStories = () => {
  return (
    <motion.section
      id="testimonials"
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, type: "spring" }}
      viewport={{ once: true, amount: 0.2 }}
      className="bg-gray-50 py-20 px-6 lg:px-12"
    >
      {/* Section Header */}
      <div className="max-w-7xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-main-font mb-4">
         Our trusted users have this to say
        </h2>
        {/* <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Trusted feedback from groups and communities using DigitalSusu to run
          their contribution circles smoothly and securely.
        </p> */}
      </div>

      {/* Testimonials Grid */}
      <div className="grid max-w-[75rem] mx-auto gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, type: "spring", delay: index * 0.1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="bg-gray-700 rounded-xl shadow-lg p-6 flex flex-col justify-between hover:shadow-2xl transition duration-300"
          >
            <p className="text-white italic mb-6">“{item.quote}”</p>
            <div className="flex items-center gap-3 mt-auto">
              {/* Initials Avatar */}
              <div className="w-10 h-10 rounded-full bg-gray-600 text-white flex items-center justify-center font-semibold">
                {getInitials(item.name)}
              </div>

              {/* Name & Role */}
              <div>
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-gray-400 text-sm">{item.role}</p>
              </div>
            </div>

          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default CustomerStories;
