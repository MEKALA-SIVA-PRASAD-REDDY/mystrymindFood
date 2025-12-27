"use client";
import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, Star, ChefHat, Plus } from "lucide-react";
import { useCart } from "./CartContext"; // adjust path

const categories = [
  { id: "all", name: "All" },
  { id: "beverages", name: "Beverages", icon: "☕" },
  { id: "breads", name: "Breads", icon: "🍞" },
  { id: "burger", name: "Burger", icon: "🍔" },
  { id: "chinese-gravy", name: "Chinese Gravy", icon: "🥘" },
  { id: "chinese-starter", name: "Chinese Starter", icon: "🥟" },
  { id: "indian", name: "Indian Cuisine", icon: "🍛" },
  { id: "mocktails", name: "Mocktails", icon: "🍹" },
  { id: "momos", name: "Momos", icon: "🥟" },
  { id: "noodles", name: "Noodles", icon: "🍜" },
  { id: "pasta", name: "Pasta", icon: "🍝" },
];

const menuData = [
  { id: 1, name: "Classic Veg Burger", category: "burger", price: 99, oldPrice: 129, tag: "Bestseller", desc: "Crispy potato patty with fresh lettuce, tomato, and our signature sauce", img: "https://thefoodjunction.mystrymind.com/assets/dish-burger-ei3viuhl.jpg" },
  { id: 2, name: "Paneer Tikka Burger", category: "burger", price: 159, tag: "Chef's Special", desc: "Grilled paneer patty marinated in tandoori spices with mint mayo", img: "https://thefoodjunction.mystrymind.com/assets/dish-burger-ei3viuhl.jpg" },
  { id: 3, name: "Mushroom Swiss Burger", category: "burger", price: 179, desc: "Sautéed mushrooms with melted Swiss cheese on a toasted brioche bun", img: "https://thefoodjunction.mystrymind.com/assets/dish-burger-ei3viuhl.jpg" },
  { id: 4, name: "Steamed Veg Momos", category: "momos", price: 79, oldPrice: 99, tag: "Bestseller", hasSizes: true, desc: "Delicate dumplings filled with seasoned vegetables, served with spicy chutney", img: "https://thefoodjunction.mystrymind.com/assets/dish-momos-DWjcwwxg.jpg" },
  { id: 5, name: "Fried Momos", category: "momos", price: 99, hasSizes: true, desc: "Crispy fried momos with mixed vegetables and aromatic spices", img: "https://thefoodjunction.mystrymind.com/assets/dish-momos-DWjcwwxg.jpg" },
  { id: 6, name: "Tandoori Momos", category: "momos", price: 109, tag: "Chef's Special", hasSizes: true, desc: "Momos grilled in tandoor with spicy tikka coating", img: "https://thefoodjunction.mystrymind.com/assets/dish-momos-DWjcwwxg.jpg" },
  { id: 7, name: "Chocolate Shake", category: "beverages", price: 129, oldPrice: 159, tag: "Bestseller", desc: "Rich and creamy chocolate milkshake topped with whipped cream", img: "https://thefoodjunction.mystrymind.com/assets/dish-shakes-DPR3IKZt.jpg" },
  { id: 8, name: "Oreo Shake", category: "beverages", price: 169, desc: "Creamy vanilla shake blended with Oreo cookies", img: "https://thefoodjunction.mystrymind.com/assets/dish-shakes-DPR3IKZt.jpg" },
  { id: 9, name: "Hakka Noodles", category: "noodles", price: 149, tag: "Bestseller", hasSizes: true, desc: "Stir-fried noodles with vegetables in Indo-Chinese style", img: "https://thefoodjunction.mystrymind.com/assets/dish-noodles-yOgotlDE.jpg" },
  { id: 10, name: "Schezwan Noodles", category: "noodles", price: 159, hasSizes: true, desc: "Spicy Schezwan sauce tossed noodles with crunchy vegetables", img: "https://thefoodjunction.mystrymind.com/assets/dish-noodles-yOgotlDE.jpg" },
  { id: 11, name: "Singapore Noodles", category: "noodles", price: 169, tag: "Chef's Special", hasSizes: true, desc: "Rice noodles with curry powder and Asian vegetables", img: "https://thefoodjunction.mystrymind.com/assets/dish-noodles-yOgotlDE.jpg" },
  { id: 12, name: "Virgin Mojito", category: "mocktails", price: 129, tag: "Bestseller", desc: "Refreshing lime and mint mocktail with soda", img: "https://thefoodjunction.mystrymind.com/assets/dish-shakes-DPR3IKZt.jpg" },
  { id: 13, name: "Blue Lagoon", category: "mocktails", price: 149, desc: "Blue curacao flavored tropical refresher", img: "https://thefoodjunction.mystrymind.com/assets/dish-shakes-DPR3IKZt.jpg" },
];

function MenuContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addToCart } = useCart();

  const [activeTab, setActiveTab] = useState(searchParams.get("category") || "all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const categoryFromURL = searchParams.get("category");
    if (categoryFromURL) {
      setActiveTab(categoryFromURL);
    } else {
      setActiveTab("all");
    }
  }, [searchParams]);

  const handleTabChange = (categoryId) => {
    setActiveTab(categoryId);
    const params = new URLSearchParams(searchParams.toString());
    if (categoryId === "all") {
      params.delete("category");
    } else {
      params.set("category", categoryId);
    }
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const filteredItems = menuData.filter(
    (item) =>
      (activeTab === "all" || item.category === activeTab) &&
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="menu" className="bg-[#121212] text-white py-16 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-2">
            Our <span className="text-yellow-500">Menu</span>
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Explore our delicious range of dishes, crafted with love and fresh ingredients.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto mb-10">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
          <input
            type="text"
            placeholder="Search for your favorite dishes..."
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1e1e1e] border border-gray-800 rounded-full py-4 pl-14 pr-6 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none transition-all"
          />
        </div>

        <div className="flex gap-3 overflow-x-auto pb-6 mb-10 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleTabChange(cat.id)}
              className={`px-6 py-2.5 rounded-full border whitespace-nowrap transition-all duration-300 flex items-center gap-2 ${
                activeTab === cat.id
                  ? "bg-yellow-500 text-black font-bold border-yellow-500 shadow-lg shadow-yellow-500/20"
                  : "bg-[#1e1e1e] border-gray-800 text-gray-300 hover:border-gray-500"
              }`}
            >
              {cat.icon && <span>{cat.icon}</span>}
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group bg-[#1e1e1e] rounded-[2rem] border border-gray-800/50 overflow-hidden transition-all duration-500 hover:border-yellow-500/40 hover:-translate-y-2 flex flex-col h-full shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 z-10">
                  <div className="w-5 h-5 border-2 border-green-500 p-[2px] rounded-sm bg-black/20 backdrop-blur-sm">
                    <div className="w-full h-full bg-green-500 rounded-full"></div>
                  </div>
                </div>
                {item.tag && (
                  <div className="absolute top-4 left-4">
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1.5 shadow-2xl ${
                        item.tag === "Bestseller"
                          ? "bg-yellow-500 text-black"
                          : "bg-white text-black"
                      }`}
                    >
                      {item.tag === "Bestseller" ? (
                        <Star size={10} fill="black" />
                      ) : (
                        <ChefHat size={10} />
                      )}
                      {item.tag}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e1e1e] via-transparent to-transparent opacity-60"></div>
              </div>

              <div className="p-6 bg-gradient-to-b from-transparent to-yellow-500/[0.02] flex-1 flex flex-col">
                <div className="flex-1">
                  <h3 className="font-bold text-xl mb-1.5 group-hover:text-yellow-500 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed mb-5 line-clamp-2">
                    {item.desc}
                  </p>
                  {item.hasSizes && (
                    <div className="flex gap-2 mb-6">
                      <button className="text-[10px] uppercase tracking-widest bg-yellow-500 text-black px-4 py-1 rounded-full font-black shadow-lg">
                        Half
                      </button>
                      <button className="text-[10px] uppercase tracking-widest bg-gray-800/50 px-4 py-1 rounded-full text-gray-400 font-bold hover:bg-gray-700 transition">
                        Full
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-800/50">
                  <div className="flex flex-col">
                    {item.oldPrice && (
                      <span className="text-xs line-through text-gray-600 font-medium">
                        ₹{item.oldPrice}
                      </span>
                    )}
                    <span className="text-2m font-black text-yellow-500">
                      ₹{item.price}
                    </span>
                  </div>
                  <button
                    className="bg-yellow-500 text-black h-11 px-6 rounded-2xl font-black flex items-center gap-2 hover:bg-yellow-400 hover:scale-105 transition-all shadow-lg"
                    onClick={() => addToCart(item)}
                  >
                    <Plus size={18} strokeWidth={3} /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              No dishes found matching your search.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default function MenuSection() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#121212] flex items-center justify-center text-white">
          Loading Menu...
        </div>
      }
    >
      <MenuContent />
    </Suspense>
  );
}
