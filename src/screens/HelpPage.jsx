import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, PhoneCall, Mail } from "lucide-react";

const faqs = [
  { q: "How do I place an order?", a: "Choose your cake, add to cart, and checkout securely. You’ll receive confirmation instantly." },
  { q: "What are your delivery options?", a: "We offer same-day, midnight, and scheduled deliveries. You can choose your preferred slot at checkout." },
  { q: "Do you offer eggless or vegan cakes?", a: "Yes, we have a wide range of eggless, vegan, and gluten-free cakes. Select your preference while ordering." },
  { q: "What payment methods do you accept?", a: "We accept all major cards, UPI, wallets, and net banking for safe transactions." },
];

export default function HelpUsPage() {
  const [activeFAQ, setActiveFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <div className="min-h-screen  p-6 md:p-12 mt-24">
      {/* Header */}
      <h1 className="text-5xl font-extrabold text-center text-[#5a311f] mb-10">Need Help? We're Here!</h1>

      {/* Video and Image Section */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-14">
        <video
          className="rounded-xl shadow-lg w-full md:w-1/2 h-[300px] object-cover"
          autoPlay
          muted
          loop
          playsInline
          src="/video.mp4"
        />
        <img
          src="/faq.jpg"
          alt="Cake Help"
          className="rounded-xl shadow-lg w-full md:w-1/3 h-[300px] object-cover"
        />
      </div>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {/* FAQ Card */}
        <Card icon={<HelpCircle />} title="FAQs" description="Find answers to common questions." />
        {/* Call Card */}
        <Card icon={<PhoneCall />} title="Call Us" description="Reach us at +123 456 7890 anytime." />
        {/* Email Card */}
        <Card icon={<Mail />} title="Email Us" description="Write to support@cakeshop.com for help." />
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-[#5a311f] mb-10">Frequently Asked Questions</h2>
        <div className="space-y-5">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="border border-[#d0a184] rounded-xl bg-white shadow-md p-5 cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-[#7a462d]">{item.q}</h3>
                <span className="text-[#9a5e3e] text-xl">{activeFAQ === index ? "-" : "+"}</span>
              </div>
              <AnimatePresence>
                {activeFAQ === index && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-[#5a311f] mt-3 text-sm leading-relaxed"
                  >
                    {item.a}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Card Component
const Card = ({ icon, title, description }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="bg-white shadow-xl rounded-2xl p-8 flex flex-col items-center text-center transition-all"
  >
    <div className="text-[#b6795a] mb-4">{React.cloneElement(icon, { size: 50 })}</div>
    <h3 className="font-semibold text-xl text-[#5a311f]">{title}</h3>
    <p className="text-sm text-[#7a462d] mt-3">{description}</p>
  </motion.div>
);
