import { Search, GraduationCap, Rocket, CheckCircle2 } from "lucide-react";
import { Reveal } from "./utils";

function RTDModel() {
  const phases = [
    {
      num: "01",
      Icon: Search,
      title: "Recruit",
      color: "#0d7b7b",
      bg: "#e6f5f5",
      desc: "Rigorous talent identification aligned with global industry standards.",
      items: [
        "Comprehensive skill assessment",
        "Industry-verified credentials",
        "Psychometric screening",
        "Cultural fit evaluation",
      ],
    },
    {
      num: "02",
      Icon: GraduationCap,
      title: "Train",
      color: "#1a9d9d",
      bg: "#e6f5f5",
      desc: "World-class certification programs bridging academia and industry demand.",
      items: [
        "Sector-specific curriculum",
        "Hands-on practical training",
        "International certifications",
        "Soft skills development",
      ],
    },
    {
      num: "03",
      Icon: Rocket,
      title: "Deploy",
      color: "#5a6370",
      bg: "#f3f3f4",
      desc: "Strategic global placements with leading multinational organisations.",
      items: [
        "Global employer network",
        "Visa & documentation support",
        "Onboarding facilitation",
        "Post-placement mentoring",
      ],
    },
  ];

  return (
    <section id="rtd-model" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center mb-20">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1.5 rounded-full"
            style={{ color: "#0d7b7b", background: "#e6f5f5" }}
          >
            Our Framework
          </span>
          <h2
            className="font-black text-slate-900 mb-4"
            style={{ fontSize: "clamp(2rem,5vw,3.2rem)", letterSpacing: "-0.02em" }}
          >
            The RTD Model
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            A proven three-phase methodology that transforms raw talent into globally deployable professionals.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector */}
          <div
            className="hidden md:block absolute top-14 left-1/4 right-1/4 h-px"
            style={{ background: "linear-gradient(90deg, #0057ff40, #00b8a040, #7c3aed40)" }}
          />

          {phases.map((p, i) => (
            <Reveal key={p.title} delay={i * 130}>
              <div className="group relative rounded-2xl p-8 border border-slate-100 bg-white hover:shadow-xl hover:shadow-slate-100 hover:-translate-y-1.5 transition-all duration-400 cursor-default">
                {/* Top color bar */}
                <div
                  className="absolute top-0 left-8 right-8 h-0.5 rounded-b-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: p.color }}
                />

                <div className="flex items-start justify-between mb-6">
                  <div
                    className="w-13 h-13 rounded-xl flex items-center justify-center p-3"
                    style={{ background: p.bg }}
                  >
                    <p.Icon size={26} style={{ color: p.color }} strokeWidth={1.8} />
                  </div>
                  <span className="text-3xl font-black" style={{ color: p.color + "25" }}>
                    {p.num}
                  </span>
                </div>

                <h3 className="font-black text-slate-900 text-xl mb-2">{p.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{p.desc}</p>

                <ul className="space-y-2.5">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 size={14} style={{ color: p.color, flexShrink: 0 }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RTDModel;
