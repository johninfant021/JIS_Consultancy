import { BadgeCheck, Plane, Building2, Globe } from "lucide-react";
import { Reveal } from "./utils";
import jiLogo from "../assets/Jis logo.png";

function About() {
  const creds = [
    {
      Icon: BadgeCheck,
      label: "ISO 9001:2015",
      sub: "Quality certified",
      color: "#0d7b7b",
      bg: "#e6f5f5",
    },
    {
      Icon: Plane,
      label: "IATA Compliant",
      sub: "Aviation standards",
      color: "#1a9d9d",
      bg: "#e6f5f5",
    },
    {
      Icon: Building2,
      label: "MEA Licensed",
      sub: "Govt. recognised",
      color: "#5a6370",
      bg: "#f3f3f4",
    },
    {
      Icon: Globe,
      label: "30+ Countries",
      sub: "Global network",
      color: "#0d7b7b",
      bg: "#e6f5f5",
    },
  ];

  return (
    <section id="about" className="py-28" style={{ background: "#f8fafc" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <Reveal>
              <span
                className="inline-block text-xs font-bold tracking-widest uppercase mb-6 px-3 py-1.5 rounded-full"
                style={{ color: "#1a9d9d", background: "#e6f5f5" }}
              >
                Why JIS
              </span>
              <h2
                className="font-black text-slate-900 mb-6"
                style={{
                  fontSize: "clamp(2rem,4vw,3rem)",
                  letterSpacing: "-0.02em",
                }}
              >
                We don't just place people —<br />
                <span
                  style={{
                    backgroundImage: "linear-gradient(135deg, #0d7b7b, #1a9d9d)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  we build futures.
                </span>
              </h2>
              <p className="text-slate-500 leading-relaxed mb-5">
                JIS Consultancy was founded on a powerful belief: the right person in the right role
                changes everything. Our Recruit-Train-Deploy model is more than a process — it's a
                commitment to every candidate's career and every client's success.
              </p>
              <p className="text-slate-500 leading-relaxed">
                From the moment we source a candidate to long after their placement, we stay invested.
                Our global network spans 30+ countries, our trainers are industry veterans, and our
                placements are built to last.
              </p>
            </Reveal>

            <Reveal delay={200} className="mt-10 grid grid-cols-2 gap-4">
              {creds.map(({ Icon: I, label, sub, color, bg }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: bg }}
                  >
                    <I size={18} style={{ color }} strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-slate-900 text-sm font-bold leading-tight">{label}</p>
                    <p className="text-slate-400 text-xs">{sub}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Visual — RTD orbit diagram */}
          <Reveal delay={300} className="flex items-center justify-center">
            <div className="relative" style={{ width: 340, height: 340 }}>
              {/* Rings */}
              <div
                className="absolute inset-0 rounded-full border border-slate-200"
                style={{ animation: "spin 40s linear infinite" }}
              />
              <div
                className="absolute inset-10 rounded-full border border-slate-100"
                style={{ animation: "spin 25s linear infinite reverse" }}
              />

              {/* Center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-28 h-28 rounded-full flex flex-col items-center justify-center shadow-lg"
                  style={{ background: "linear-gradient(135deg, #0d7b7b, #1a9d9d)" }}
                >
                  <img src={jiLogo} alt="JIS Logo" className="w-16 h-16 object-contain" />
                  <span className="text-teal-100 text-xs font-semibold">RTD</span>
                </div>
              </div>

              {/* Orbit nodes */}
              {[
                {
                  label: "RECRUIT",
                  Icon: Globe,
                  angle: -90,
                  color: "#0057ff",
                  bg: "#eff4ff",
                },
                {
                  label: "TRAIN",
                  Icon: BadgeCheck,
                  angle: 30,
                  color: "#00b8a0",
                  bg: "#e6faf8",
                },
                {
                  label: "DEPLOY",
                  Icon: Building2,
                  angle: 150,
                  color: "#7c3aed",
                  bg: "#f3f0ff",
                },
              ].map(({ label, Icon: I, angle, color, bg }) => {
                const rad = (angle * Math.PI) / 180;
                const r = 128;
                const x = 170 + r * Math.cos(rad);
                const y = 170 + r * Math.sin(rad);
                return (
                  <div
                    key={label}
                    className="absolute flex flex-col items-center justify-center rounded-2xl shadow-sm"
                    style={{
                      left: x - 38,
                      top: y - 38,
                      width: 76,
                      height: 76,
                      background: bg,
                      border: `1.5px solid ${color}30`,
                    }}
                  >
                    <I size={20} style={{ color }} strokeWidth={1.8} />
                    <span
                      className="text-xs font-black mt-1"
                      style={{ color, fontSize: "9px", letterSpacing: "0.05em" }}
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default About;
