import { Star } from "lucide-react";
import { Reveal } from "./utils";

function Testimonials() {
  const items = [
    {
      quote:
        "JIS placed 40 engineers for our Gulf expansion in under 8 weeks. Screening quality was exceptional.",
      name: "Ahmed Al-Rashidi",
      role: "HR Director, Gulf Infrastructure Co.",
      sector: "Construction",
      initials: "AA",
    },
    {
      quote:
        "Their aviation training program produced cabin crew ready for IATA standards from day one.",
      name: "Priya Sharma",
      role: "Talent Lead, Regional Airline",
      sector: "Aviation",
      initials: "PS",
    },
    {
      quote:
        "The RTD model transformed how we onboard healthcare workers. Zero attrition in the first year.",
      name: "Dr. Marcus Webb",
      role: "COO, International Clinic Group",
      sector: "Health",
      initials: "MW",
    },
  ];

  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center mb-20">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1.5 rounded-full"
            style={{ color: "#d97706", background: "#fffbeb" }}
          >
            Client Stories
          </span>
          <h2
            className="font-black text-slate-900 mb-4"
            style={{
              fontSize: "clamp(2rem,5vw,3.2rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Trusted by Industry Leaders
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={i * 110}>
              <div className="bg-white rounded-2xl p-7 border border-slate-100 hover:shadow-lg hover:shadow-slate-100 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
                <div className="flex gap-0.5 mb-5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-sm italic mb-6 flex-1">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-black text-xs text-white flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #0057ff, #00b8a0)" }}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-slate-900 text-sm font-bold">{t.name}</p>
                    <p className="text-slate-400 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
