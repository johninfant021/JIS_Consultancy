import {
  Users,
  BookOpen,
  Award,
  Globe,
  TrendingUp,
  Handshake,
} from "lucide-react";
import { Reveal } from "./utils";

function Services() {
  const services = [
    {
      Icon: Users,
      title: "Executive Recruitment",
      color: "#0d7b7b",
      bg: "#e6f5f5",
      desc: "Strategic sourcing of mid-to-senior professionals using AI-augmented matching and deep industry networks.",
    },
    {
      Icon: BookOpen,
      title: "Training & Upskilling",
      color: "#1a9d9d",
      bg: "#e6f5f5",
      desc: "Industry-accredited programs from foundation to advanced levels, delivered in-person or virtually worldwide.",
    },
    {
      Icon: Award,
      title: "Certification Programs",
      color: "#5a6370",
      bg: "#f3f3f4",
      desc: "International certifications across IATA, ISO, NEBOSH, HABC, and sector-specific awarding bodies.",
    },
    {
      Icon: Globe,
      title: "Global Deployment",
      color: "#0d7b7b",
      bg: "#e6f5f5",
      desc: "End-to-end placement logistics: documentation, visa support, relocation, and onboarding facilitation.",
    },
    {
      Icon: TrendingUp,
      title: "Career Development",
      color: "#1a9d9d",
      bg: "#e6f5f5",
      desc: "Continuous mentoring, performance tracking, and reskilling support for all deployed professionals.",
    },
    {
      Icon: Handshake,
      title: "Employer Solutions",
      color: "#5a6370",
      bg: "#f3f3f4",
      desc: "Bespoke workforce planning, RTD pipeline design, and talent consulting for enterprise clients globally.",
    },
  ];

  return (
    <section id="services" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center mb-20">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1.5 rounded-full"
            style={{ color: "#0d7b7b", background: "#e6f5f5" }}
          >
            What We Do
          </span>
          <h2
            className="font-black text-slate-900 mb-4"
            style={{ fontSize: "clamp(2rem,5vw,3.2rem)", letterSpacing: "-0.02em" }}
          >
            Core Services
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Integrated workforce solutions across the full talent lifecycle.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="group bg-white rounded-2xl p-7 border border-slate-100 hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-1 transition-all duration-300 cursor-default h-full">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: s.bg }}
                >
                  <s.Icon size={22} style={{ color: s.color }} strokeWidth={1.8} />
                </div>
                <h3 className="font-black text-slate-900 text-lg mb-3">{s.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
                <div
                  className="mt-5 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded"
                  style={{ background: `linear-gradient(90deg, ${s.color}, transparent)` }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
