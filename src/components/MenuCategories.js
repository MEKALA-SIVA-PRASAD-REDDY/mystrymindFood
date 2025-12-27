"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const categories = [
  { id: "beverages", icon: "☕", title: "Beverages" },
  { id: "breads", icon: "🍞", title: "Breads" },
  { id: "burger", icon: "🍔", title: "Burger" },
  { id: "chinese-gravy", icon: "🥘", title: "Chinese Gravy" },
  { id: "chinese-starter", icon: "🥟", title: "Chinese Starter" },
  { id: "indian", icon: "🍛", title: "Indian Cuisine Meal Kits" },
  { id: "mocktails", icon: "🍹", title: "Mocktails" },
  { id: "momos", icon: "🥟", title: "Momos" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const card = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export default function MenuCategories() {
  const router = useRouter();

  return (
    <section className="relative w-full bg-[#0b0b0b] py-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,193,7,0.05),transparent_70%)]" />

      <motion.div
        className="relative mx-auto max-w-7xl px-6 text-center"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.3 }}
      >
        <motion.h2
          variants={card}
          className="text-3xl md:text-4xl font-extrabold text-white mb-4"
        >
          Explore Our <span className="text-yellow-400">Menu</span>
        </motion.h2>

        <motion.p
          variants={card}
          className="mx-auto max-w-xl text-sm md:text-base text-yellow-200/70 mb-16"
        >
          From sizzling burgers to steaming momos, we&apos;ve got something for every craving
        </motion.p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={container}
        >
          {categories.map((item) => (
            <motion.div
              key={item.id}
              variants={card}
              // FIXED: Changed /menu to /Menu
              onClick={() => router.push(`/Menu?category=${item.id}`)}
              className="
                cursor-pointer
                rounded-[28px]
                bg-[#141414]
                px-8 py-12
                text-center
                border border-yellow-400/10
                shadow-[inset_0_0_35px_rgba(255,193,7,0.04)]
                transition-all duration-300
                hover:bg-yellow-400/5
                hover:border-yellow-400/40
                hover:shadow-[0_0_18px_rgba(255,193,7,0.18)]
                hover:scale-[1.02]
              "
            >
              <div className="mb-6 text-4xl">{item.icon}</div>
              <h3 className="text-base font-semibold text-white">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={card} className="mt-20">
          <button
            // FIXED: Ensured this matches your /Menu folder
            onClick={() => router.push("/Menu")}
            className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 px-10 py-4 text-white font-semibold transition hover:bg-yellow-400 hover:text-black hover:shadow-[0_0_30px_rgba(255,193,7,0.4)]"
          >
            View All Categories →
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}