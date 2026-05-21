import {
  Plane,
  ShieldCheck,
  HeartPulse,
  UtensilsCrossed,
  HardHat,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "./utils";

function Sectors() {
  const sectors = [
    {
      Icon: Plane,
      title: "Aviation",
      color: "#0d7b7b",
      bg: "#e6f5f5",
      desc: "Pilots, cabin crew, ATC officers, ground handlers, and MRO technicians for global airlines and airports.",
    },
    {
      Icon: ShieldCheck,
      title: "Safety",
      color: "#5a6370",
      bg: "#f3f3f4",
      desc: "HSE officers, safety auditors, fire safety specialists, and industrial safety personnel for high-risk operations.",
    },
    {
      Icon: HeartPulse,
      title: "Health",
      color: "#1a9d9d",
      bg: "#e6f5f5",
      desc: "Nurses, allied health professionals, paramedics, and healthcare administrators for hospitals globally.",
    },
    {
      Icon: UtensilsCrossed,
      title: "Hospitality",
      color: "#0d7b7b",
      bg: "#e6f5f5",
      desc: "Hotel management, F&B specialists, event planners, and guest experience pros for luxury brands worldwide.",
    },
    {
      Icon: HardHat,
      title: "Construction",
      color: "#5a6370",
      bg: "#f3f3f4",
      desc: "Civil engineers, project managers, skilled technicians, and site supervisors for landmark infrastructure projects.",
    },
  ];

  return (
    <section id="sectors" className="py-28" style={{ background: "#f8fafc" }}>
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center mb-20">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1.5 rounded-full"
            style={{ color: "#0d7b7b", background: "#e6f5f5" }}
          >
            Industries We Serve
          </span>
          <h2
            className="font-black text-slate-900 mb-4"
            style={{ fontSize: "clamp(2rem,5vw,3.2rem)", letterSpacing: "-0.02em" }}
          >
            Five Core Sectors
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Deep vertical expertise across the industries that power the global economy.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectors.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div className="group bg-white rounded-2xl p-7 border border-slate-100 hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-1 transition-all duration-300 cursor-default h-full">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: s.bg }}
                >
                  <s.Icon size={22} style={{ color: s.color }} strokeWidth={1.8} />
                </div>
                <h3 className="font-black text-slate-900 text-lg mb-2">{s.title}</h3>
                <div
                  className="w-8 h-0.5 rounded mb-3 transition-all duration-300 group-hover:w-14"
                  style={{ background: s.color }}
                />
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}

          {/* CTA card */}
          <Reveal delay={450}>
            <div
              className="rounded-2xl p-7 h-full flex flex-col justify-between cursor-pointer group hover:scale-[1.02] transition-all duration-300"
              style={{ background: "linear-gradient(135deg, #0d7b7b, #1a9d9d)" }}
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-5">
                  <Briefcase size={22} className="text-white" strokeWidth={1.8} />
                </div>
                <p className="text-blue-100 text-xs font-bold tracking-widest uppercase mb-3">
                  Custom Solutions
                </p>
                <h3 className="font-black text-white text-xl mb-2">Need a different industry?</h3>
                <p className="text-blue-100 text-sm">We tailor workforce solutions for niche verticals too.</p>
              </div>
              <div className="mt-8 flex items-center gap-2 text-white text-sm font-semibold group-hover:gap-3 transition-all">
                Talk to us <ArrowRight size={16} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Sectors;
