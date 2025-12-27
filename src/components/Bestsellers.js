"use client";

import { useCart } from "./CartContext"; // <-- add this import

const items = [
  {
    id: 101,
    name: "Classic Veg Burger",
    desc: "Crispy potato patty with fresh lettuce, tomato, and our signature sauce",
    img: "https://thefoodjunction.mystrymind.com/assets/dish-burger-ei3viuhl.jpg",
    price: 99,
    oldPrice: 129,
    off: "23% OFF",
    veg: true,
    type: "single",
  },
  {
    id: 102,
    name: "Steamed Veg Momos",
    desc: "Delicate dumplings filled with seasoned vegetables, served with spicy chutney",
    img: "https://thefoodjunction.mystrymind.com/assets/dish-momos-DWjcwwxg.jpg",
    price: 79,
    oldPrice: 99,
    off: "20% OFF",
    veg: true,
    type: "half-full",
  },
  {
    id: 103,
    name: "Chocolate Shake",
    desc: "Rich and creamy chocolate milkshake topped with whipped cream",
    img: "https://thefoodjunction.mystrymind.com/assets/dish-pasta-DUP_T85W.jpg",
    price: 129,
    oldPrice: 159,
    off: "19% OFF",
    veg: true,
    type: "single",
  },
  {
    id: 104,
    name: "Alfredo Pasta",
    desc: "Creamy white sauce pasta with herbs and parmesan cheese",
    img: "https://thefoodjunction.mystrymind.com/assets/dish-shakes-DPR3IKZt.jpg",
    price: 179,
    veg: true,
    type: "half-full",
  },
];

export default function Bestsellers() {
  const { addToCart } = useCart(); // <-- use context

  return (
    <section className="relative w-full bg-[#0b0b0b] py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,193,7,0.05),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Our <span className="text-yellow-400">Bestsellers</span>
          </h2>
          <p className="mt-3 text-yellow-200/70 text-sm md:text-base">
            Customer favourites that keep them coming back for more
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="
                group
                relative
                rounded-[26px]
                bg-[#141414]
                border border-yellow-400/10
                overflow-hidden
                shadow-[inset_0_0_40px_rgba(255,193,7,0.04)]
                transition
                duration-300
                ease-out
                hover:scale-[1.03]
                hover:border-yellow-400/30
                hover:shadow-[0_0_45px_rgba(255,193,7,0.18)]
              "
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="
                    h-full w-full object-cover
                    transition
                    duration-500
                    ease-out
                    group-hover:scale-110
                  "
                />
                <div className="absolute inset-0 bg-black/40" />

                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
                  ⭐ Bestseller
                </span>

                {item.veg && (
                  <span className="absolute top-3 right-3 h-5 w-5 rounded border border-green-500 flex items-center justify-center">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white mb-1">
                  {item.name}
                </h3>

                <p className="text-sm text-yellow-200/60 mb-4">
                  {item.desc}
                </p>

                {item.type === "half-full" && (
                  <div className="flex gap-2 mb-4">
                    <span className="rounded-full bg-yellow-400 px-4 py-1 text-xs font-semibold text-black">
                      Half
                    </span>
                    <span className="rounded-full bg-[#1f1f1f] px-4 py-1 text-xs font-semibold text-white">
                      Full
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div>
                    {item.oldPrice && (
                      <span className="text-sm line-through text-gray-500 mr-2">
                        ₹{item.oldPrice}
                      </span>
                    )}
                    <span className="text-lg font-bold text-yellow-400">
                      ₹{item.price}
                    </span>
                    {item.off && (
                      <span className="ml-2 rounded bg-green-600/20 px-2 py-0.5 text-xs font-bold text-green-400">
                        {item.off}
                      </span>
                    )}
                  </div>

                  <button
                    className="
                      rounded-full
                      bg-yellow-400
                      px-5 py-2
                      text-sm font-bold text-black
                      transition
                      hover:scale-105
                    "
                    onClick={() => addToCart(item)} // <-- add to cart
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
