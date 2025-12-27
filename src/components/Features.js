"use client";

import { Sparkles, Award, Clock, Truck } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Sparkles,
    title: "Fresh Ingredients",
    desc: "Sourced daily from local markets",
  },
  {
    icon: Award,
    title: "Multiple Cuisines",
    desc: "Indian, Chinese, Italian & more",
  },
  {
    icon: Clock,
    title: "Fast Ordering",
    desc: "Order online, call, or WhatsApp",
  },
  {
    icon: Truck,
    title: "Quick Delivery",
    desc: "Hot & fresh to your doorstep",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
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

export default function Features() {
  return (
    <section className="relative py-16 bg-secondary/30 overflow-hidden">

      {/* soft ambient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,193,7,0.04),transparent_75%)]" />

      <motion.div
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.3 }}
      >
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {features.map((itemData, i) => (
            <motion.div
              key={i}
              variants={item}
              className="
                text-center
                p-6
                rounded-2xl
                bg-[#141414]
                border border-yellow-400/20
                transition-all
                duration-300
                hover:border-yellow-400/40
                hover:-translate-y-1
              "
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-yellow-400/10">
                <itemData.icon className="h-7 w-7 text-yellow-400" />
              </div>

              <h3 className="mb-2 text-base font-semibold text-white">
                {itemData.title}
              </h3>

              <p className="text-sm text-yellow-200/60 leading-relaxed">
                {itemData.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
