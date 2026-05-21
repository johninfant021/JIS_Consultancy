import { BadgeCheck, ArrowRight } from "lucide-react";
import { Reveal, Counter } from "./utils";

function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(155deg, #0a1628 0%, #0e2247 40%, #0a3d62 100%)" }}
    >
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Glow blobs */}
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,87,255,0.18) 0%, transparent 70%)",
          top: "-150px",
          left: "-150px",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,184,160,0.15) 0%, transparent 70%)",
          bottom: "-100px",
          right: "-100px",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-24 pb-16">
        {/* Pill badge */}
        <Reveal>
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-xs font-bold tracking-widest uppercase"
            style={{
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#7dd3fc",
              background: "rgba(255,255,255,0.06)",
            }}
          >
            <BadgeCheck size={12} /> ISO 9001:2015 · MEA Licensed · IATA Compliant
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1
            className="font-black text-white leading-[1.05] mb-6"
            style={{ fontSize: "clamp(3rem,7.5vw,5.8rem)", letterSpacing: "-0.03em" }}
          >
            Recruit.{" "}
            <span
              style={{
                backgroundImage: "linear-gradient(90deg, #38bdf8, #00e5cc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Train.
            </span>{" "}
            Deploy.
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p
            className="text-slate-300 font-light mb-4 mx-auto"
            style={{
              fontSize: "clamp(1.05rem,2.5vw,1.3rem)",
              maxWidth: "580px",
              lineHeight: 1.7,
            }}
          >
            JIS Consultancy connects exceptional talent with world-class opportunities across 5 critical sectors — globally.
          </p>
          <p className="text-slate-500 text-sm tracking-widest uppercase mb-10">
            Building Tomorrow's Workforce · Today
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="flex flex-wrap gap-4 justify-center mb-16">
            <button
              onClick={() =>
                document.getElementById("rtd-model")?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-all duration-200 hover:scale-105 hover:shadow-2xl hover:shadow-teal-900/50"
              style={{ background: "linear-gradient(135deg, #0d7b7b, #1a9d9d)" }}
            >
              Explore RTD Model <ArrowRight size={16} />
            </button>
            <button
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white/90 hover:bg-white/10 transition-all duration-200"
              style={{ border: "1px solid rgba(255,255,255,0.2)" }}
            >
              Partner With Us
            </button>
          </div>
        </Reveal>

        {/* Stats */}
        <Reveal delay={320}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { n: 5000, s: "+", label: "Professionals Placed" },
              { n: 5, s: "", label: "Industry Sectors" },
              { n: 30, s: "+", label: "Countries Served" },
              { n: 98, s: "%", label: "Client Satisfaction" },
            ].map(({ n, s, label }) => (
              <div
                key={label}
                className="rounded-2xl px-4 py-5 text-center"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div className="text-2xl font-black text-white mb-1">
                  <Counter target={n} suffix={s} />
                </div>
                <div className="text-xs text-slate-400">{label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs tracking-widest uppercase">
        Scroll
        <div
          className="w-px h-8"
          style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)" }}
        />
      </div>
    </section>
  );
}

export default Hero;
