"use client";

import { Award } from "lucide-react";

export default function Rewards() {
  return (
    <section className="relative w-full bg-[#0b0b0b] py-24 overflow-hidden">
      <div className="relative mx-auto max-w-6xl px-6">
        <div className="relative rounded-3xl bg-gradient-to-br from-yellow-400/20 via-[#141414] to-yellow-400/10 border border-yellow-400/30 p-8 md:p-12 overflow-hidden">

          {/* glow blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-yellow-400/10 rounded-full blur-2xl" />

          <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
            {/* Left */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Earn <span className="text-yellow-400">Rewards</span> with Every Order
              </h2>

              <p className="text-yellow-200/70 mb-6">
                Join our loyalty program and earn 2 points for every ₹100 spent.
                Redeem your points for delicious discounts!
              </p>

              <div className="flex gap-4">
                <div className="px-4 py-3 rounded-xl bg-[#141414]/80 border border-yellow-400/20">
                  <p className="text-2xl font-bold text-yellow-400">2 pts</p>
                  <p className="text-sm text-yellow-200/60">per ₹100</p>
                </div>

                <div className="px-4 py-3 rounded-xl bg-[#141414]/80 border border-yellow-400/20">
                  <p className="text-2xl font-bold text-yellow-400">1 pt</p>
                  <p className="text-sm text-yellow-200/60">= ₹1</p>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="text-center">
              <div className="inline-block p-8 rounded-full bg-yellow-400/20 border border-yellow-400/30">
                <Award className="w-20 h-20 text-yellow-400" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
