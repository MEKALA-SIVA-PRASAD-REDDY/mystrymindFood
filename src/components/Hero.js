"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const lines = [
    "Where Every ",
    "Flavour",
    "\nTells a Story",
  ];

  const [text, setText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= lines.length) return;

    const currentLine = lines[lineIndex];

    if (charIndex < currentLine.length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + currentLine[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 70);
      return () => clearTimeout(timeout);
    } else {
      setText((prev) => prev + "");
      setLineIndex((prev) => prev + 1);
      setCharIndex(0);
    }
  }, [charIndex, lineIndex]);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0b0b0b]">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://thefoodjunction.mystrymind.com/assets/hero-bg-B--u-RpV.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,193,7,0.18),transparent_70%)]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-start justify-center px-6 pt-[18vh]">
        <div className="max-w-5xl text-center">

          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-black/60 px-5 py-2 backdrop-blur">
            <span className="text-sm font-medium text-yellow-400">
              ✨ Premium Café & Restaurant
            </span>
          </div>

          {/* Typing Heading */}
          <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl whitespace-pre-line">
            {text.includes("Flavour") ? (
              <>
                {text.split("Flavour")[0]}
                <span className="text-yellow-400">Flavour</span>
                {text.split("Flavour")[1]}
              </>
            ) : (
              text
            )}
            {lineIndex < lines.length && (
              <span className="inline-block ml-1 w-[2px] h-[1em] bg-yellow-400 animate-pulse" />
            )}
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mb-12 max-w-2xl text-gray-300 md:text-lg">
            Experience the perfect blend of taste, ambience, and hospitality.
            Fresh ingredients. Multiple cuisines.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center gap-5 sm:flex-row justify-center">
            <Link
              href="/Menu"
              className="rounded-full bg-yellow-400 px-10 py-4 text-lg font-semibold text-black shadow-[0_0_35px_rgba(255,193,7,0.45)] transition hover:scale-105"
            >
              Order Now →
            </Link>

            <Link
              href="/Menu"
              className="rounded-full border border-white/40 px-10 py-4 text-lg font-semibold text-white transition hover:bg-white/10"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-yellow-400/50 p-1">
          <span className="h-2 w-1 rounded-full bg-yellow-400" />
        </div>
      </div>
    </section>
  );
}
