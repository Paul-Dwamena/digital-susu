import React, { useState, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";


const faqData = [
  {
    question: "What is DigitalSusu?",
    answer:
      "DigitalSusu is a platform that helps groups run contribution circles (Susu) digitally. It makes tracking payments, scheduling payouts, and managing members simple, transparent, and secure.",
  },
  {
    question: "How does a contribution circle work on DigitalSusu?",
    answer:
      "A group leader creates a circle, invites members, sets the contribution amount and schedule, and the system automatically tracks payments and rotates payouts based on the agreed order.",
  },
  {
    question: "Is my money safe?",
    answer:
      "Yes. All transactions are securely processed and recorded. Members can see payment confirmations and payout records, ensuring full transparency within the group.",
  },
  {
    question: "What happens if someone misses a contribution?",
    answer:
      "Group leaders are notified immediately when a payment is missed. The system keeps a clear record of all contributions, helping the group handle delays fairly and transparently.",
  },
  {
    question: "Can I use DigitalSusu for small groups?",
    answer:
      "Absolutely. DigitalSusu works perfectly for small friend groups, church members, teachers, market traders, and workplace teams — whether you’re 5 people or 50.",
  },
  {
    question: "How are payouts managed?",
    answer:
      "Payouts follow the schedule you set when creating the circle. The system tracks rotation automatically, ensuring everyone receives their payout in the correct order.",
  },
  {
    question: "Do members need technical knowledge?",
    answer:
      "Not at all. The app is simple and easy to use. Members only need to view reminders, make contributions, and track payouts — everything is clearly displayed.",
  },
  {
    question: "Can I manage multiple circles?",
    answer:
      "Yes. You can create and manage multiple contribution circles at the same time, each with its own members and schedule.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply sign up, create your circle, invite members, and set your contribution schedule. You can also request a demo if you’d like a walkthrough first.",
  },
];



const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);
    // const sectionRef = useRef(null);

    const toggleAccordion = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const ref = useRef(null);

   


    return (
        <motion.section
            ref={ref}
            id="faq"
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            viewport={{ once: true, amount: 0.2 }}



            className="bg-white py-20 px-6 lg:px-12"
        >
            <div>
                <h2 className="text-4xl font-bold text-main-font mb-12 text-center">
                    Frequently Asked Questions
                </h2>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
                {faqData.map((item, index) => (
                    <div
                        key={index}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="bg-white rounded-xl shadow-md overflow-hidden"
                    >
                        <button
                            onClick={() => toggleAccordion(index)}
                            className="w-full flex justify-between items-center px-6 py-4 text-left text-lg font-semibold text-main-font hover:bg-gray-100 transition"
                        >
                            {item.question}
                            <ChevronDown
                                className={`ml-2 transition-transform duration-100 ${openIndex === index ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        <AnimatePresence initial={false}>
                            {openIndex === index && (
                                <motion.div
                                    key="content"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    // exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="px-6 pb-4 text-gray-700 overflow-hidden"
                                >
                                    <p>{item.answer}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </motion.section>
    );
};

export default FAQ;
