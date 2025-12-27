"use client";

import {
  Instagram,
  Facebook,
  Twitter,
  MapPin,
  Phone,
  Mail,
  ArrowUp,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#141414] border-t border-yellow-400/20">
      <div className="mx-auto max-w-7xl px-4 py-12">

        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand */}
          <div>
            <a href="/" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-yellow-400 flex items-center justify-center">
                <span className="text-black font-bold text-xl">TFJ</span>
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">
                  The Food Junction
                </h3>
                <p className="text-sm text-yellow-400">
                  Feed Your Buds
                </p>
              </div>
            </a>

            <p className="text-sm text-yellow-200/60 mb-4">
              Where every flavour tells a story. Fresh ingredients, multiple
              cuisines, unforgettable experiences.
            </p>

            <div className="flex gap-3">
              <SocialIcon href="https://instagram.com" icon={<Instagram />} />
              <SocialIcon href="https://facebook.com" icon={<Facebook />} />
              <SocialIcon href="https://twitter.com" icon={<Twitter />} />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <FooterLink href="/menu">Menu</FooterLink>
              <FooterLink href="/contact">Contact</FooterLink>
              <FooterLink href="/menu?category=burger">Burgers</FooterLink>
              <FooterLink href="/menu?category=pasta">Pasta</FooterLink>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-yellow-200/60">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 text-yellow-400 shrink-0" />
                <span>
                  123 xyz Street, Connaught Place, Mumbai - 110001
                </span>
              </li>

              <li>
                <a
                  href="tel:+919999999999"
                  className="flex items-center gap-3 hover:text-yellow-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-yellow-400" />
                  +91 99999 99999
                </a>
              </li>

              <li>
                <a
                  href="mailto:hello@thefoodjunction.com"
                  className="flex items-center gap-3 hover:text-yellow-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-yellow-400" />
                  hello@thefoodjunction.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-white mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-sm text-yellow-200/60">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span>10:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sat - Sun</span>
                <span>9:00 AM - 12:00 AM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-yellow-400/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-yellow-200/60">
            © 2025 The Food Junction. All rights reserved.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="h-10 w-10 rounded-xl flex items-center justify-center text-white hover:bg-white/10 transition"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Helpers ---------- */

function FooterLink({ href, children }) {
  return (
    <li>
      <a
        href={href}
        className="text-yellow-200/60 hover:text-yellow-400 transition-colors"
      >
        {children}
      </a>
    </li>
  );
}

function SocialIcon({ href, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="h-10 w-10 rounded-xl flex items-center justify-center text-white hover:bg-white/10 transition"
    >
      {icon}
    </a>
  );
}
