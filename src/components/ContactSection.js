"use client";

/* 🔥 WhatsApp SVG Icon */
function WhatsAppIcon({ className = "h-6 w-6 fill-current" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 640 640"
      className={className}
      aria-hidden="true"
    >
      <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z" />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <section className="relative min-h-screen bg-[#0b0b0b] text-white overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,193,7,0.12),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24">

        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold">
            Get in <span className="text-yellow-400">Touch</span>
          </h1>
          <p className="mt-4 text-white/60">
            We'd love to hear from you. Visit us, call us, or drop us a message.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT */}
          <div className="space-y-6">

            <InfoCard
              icon="📍"
              title="Visit Us"
              content={
                <>
                  123 xyz Street, Connaught Place <br />
                  New Delhi - 110001, India
                </>
              }
            />

            <InfoCard
              icon="🕒"
              title="Opening Hours"
              content={
                <>
                  Monday - Friday: 10:00 AM - 11:00 PM <br />
                  Saturday - Sunday: 9:00 AM - 12:00 AM
                </>
              }
            />

            <InfoCard
              icon="✉️"
              title="Email Us"
              highlight="hello@thefoodjunction.com"
            />

            {/* CTA Buttons */}
            <div className="flex gap-6 pt-6">

              {/* CALL */}
              <a
                href="tel:+919999999999"
                className="flex-1 text-center rounded-full bg-yellow-400 py-4 font-semibold text-black shadow-[0_0_30px_rgba(255,193,7,0.35)] hover:scale-[1.02] transition"
              >
                📞 Call Now
              </a>

              {/* WHATSAPP */}
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 rounded-full border border-white/20 py-4 font-semibold hover:bg-white/5 transition"
              >
                {/* WhatsApp Icon with background */}
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.8)]">
                  <WhatsAppIcon className="h-4 w-4 text-white" />
                </span>

                WhatsApp
              </a>


            </div>
          </div>

          {/* RIGHT - MAP */}
          <div className="relative h-[520px] rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
            <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
              <span className="rounded-full bg-black/60 px-6 py-3 text-sm text-white/80">
                Use ctrl + scroll to zoom the map
              </span>
            </div>

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3934.238418226269!2d77.6772387747878!3d9.574705190510079!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06dbc06968e9eb%3A0x6cfd8f94e42f98c4!2sKalasalingam%20Academy%20of%20Research%20and%20Education!5e0!3m2!1sen!2sin!4v1766762628808!5m2!1sen!2sin"
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* 🔥 Floating WhatsApp */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 group"
      >
        <span className="absolute inset-0 rounded-full bg-green-500 blur-xl opacity-70 animate-ping"></span>
        <span
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-green-500
          shadow-[0_0_35px_rgba(34,197,94,0.9)]
          group-hover:scale-110 transition-all duration-300"
        >
          <WhatsAppIcon className="h-7 w-7 text-white" />
        </span>
      </a>

    </section>
  );
}

/* Reusable card */
function InfoCard({ icon, title, content, highlight }) {
  return (
    <div className="flex gap-4 rounded-2xl bg-[#161616] p-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-400/10 text-xl">
        {icon}
      </div>
      <div>
        <h3 className="font-semibold mb-1">{title}</h3>
        {content && <p className="text-white/60 leading-relaxed">{content}</p>}
        {highlight && <p className="text-yellow-400 font-medium">{highlight}</p>}
      </div>
    </div>
  );
}
