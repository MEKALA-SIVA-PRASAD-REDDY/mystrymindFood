"use client";

import { Quote, Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Priya Sharma",
    initials: "PS",
    time: "2 days ago",
    rating: 5,
    text:
      "Absolutely amazing food! The momos are to die for. Best café experience in Delhi. Will definitely come back!",
  },
  {
    name: "Rahul Verma",
    initials: "RV",
    time: "1 week ago",
    rating: 5,
    text:
      "The pasta here is authentic Italian taste. Great ambience and friendly staff. Highly recommended!",
  },
  {
    name: "Ananya Singh",
    initials: "AS",
    time: "2 weeks ago",
    rating: 4,
    text:
      "Love their shakes and burgers. Quick delivery and food always arrives hot. My go-to place for ordering!",
  },
  {
    name: "Vikram Malhotra",
    initials: "VM",
    time: "3 weeks ago",
    rating: 5,
    text:
      "The loyalty points system is great! Already redeemed points on my third order. Food quality is consistently excellent.",
  },
  {
    name: "Neha Gupta",
    initials: "NG",
    time: "1 month ago",
    rating: 5,
    text:
      "Tried their Chinese starters and noodles – absolutely delicious! The portion sizes are generous too.",
  },
  {
    name: "Arjun Kapoor",
    initials: "AK",
    time: "1 month ago",
    rating: 4,
    text:
      "Great variety of cuisines under one roof. The tandoori rolls are my favorite. Fast ordering via WhatsApp!",
  },
];

/* stagger container */
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

/* card animation */
const card = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function Testimonials() {
  return (
    <section className="relative w-full bg-[#0b0b0b] py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,193,7,0.05),transparent_70%)]" />

      <motion.div
        className="relative mx-auto max-w-7xl px-6"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.25 }}
      >
        {/* Header */}
        <motion.div variants={card} className="text-center mb-16">
          <p className="text-sm tracking-widest text-yellow-400 font-semibold mb-2">
            TESTIMONIALS
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-yellow-200/70 text-sm md:text-base max-w-xl mx-auto">
            Don&apos;t just take our word for it – hear from our happy customers
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={card}
              className="relative group bg-[#141414] border border-yellow-400/10 rounded-xl p-6 hover:border-yellow-400/30 transition"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-yellow-400/10 group-hover:text-yellow-400/20" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className={`w-4 h-4 ${
                      idx < t.rating
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-600"
                    }`}
                  />
                ))}
              </div>

              <p className="text-white/90 text-sm leading-relaxed mb-4">
                “{t.text}”
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-yellow-400/20 flex items-center justify-center">
                  <span className="text-yellow-400 font-semibold text-sm">
                    {t.initials}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-white text-sm">{t.name}</p>
                  <p className="text-yellow-200/60 text-xs">{t.time}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Rating summary */}
        <motion.div
          variants={card}
          className="flex justify-center mt-16"
        >
          <div className="inline-flex items-center gap-4 bg-[#141414] border border-yellow-400/20 rounded-full px-8 py-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>

            <div className="h-8 w-px bg-yellow-400/20" />

            <div>
              <p className="font-bold text-white">4.8 / 5</p>
              <p className="text-xs text-yellow-200/60">
                Based on 500+ reviews
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
