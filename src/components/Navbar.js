"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./CartContext"; // adjust path

export default function Navbar() {
  const pathname = usePathname();
  const { totalCount } = useCart();

  const linkClass = (path) =>
    `relative text-sm font-medium transition ${
      pathname === path
        ? "text-yellow-400 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:bg-yellow-400"
        : "text-gray-300 hover:text-white"
    }`;

  return (
    <nav className="fixed top-0 z-50 w-full">
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-transparent backdrop-blur-md border-b border-white/10" />

      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-yellow-400 font-extrabold text-black">
            TFJ
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none text-white">
              The Food Junction
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-wide text-yellow-400">
              Feed Your Buds
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          <Link href="/Home" className={linkClass("/Home")}>
            Home
          </Link>
          <Link href="/Menu" className={linkClass("/Menu")}>
            Menu
          </Link>
          <Link href="/Contact" className={linkClass("/Contact")}>
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-6">
          <button className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-yellow-400 hover:text-yellow-400">
            👤
          </button>

          <button className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-yellow-400 hover:text-yellow-400">
            👜
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-yellow-400 text-[10px] font-bold text-black">
              {totalCount}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
