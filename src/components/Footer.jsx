import { Mail } from "lucide-react";
import { LinkedinIcon, FacebookIcon, TwitterIcon } from "./utils";
import jiLogo from "../assets/Jis logo.png";

function Footer() {
  const scroll = (id) =>
    document.getElementById(id.toLowerCase().replace(/\s+/g, "-"))?.scrollIntoView({
      behavior: "smooth",
    });

  return (
    <footer className="bg-slate-900">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <img src={jiLogo} alt="JIS Logo" className="h-9 w-9 object-contain" />
              <span className="font-black text-xl text-white tracking-tight">JIS Consultancy</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5 max-w-xs">
              Building tomorrow's workforce through proven Recruit-Train-Deploy methodology. Trusted
              globally since 2010.
            </p>
            <div className="flex flex-wrap gap-2">
              {["ISO 9001:2015", "MEA Licensed", "IATA Compliant"].map((b) => (
                <span
                  key={b}
                  className="text-xs px-2.5 py-1 rounded-lg font-semibold"
                  style={{
                    color: "#7dd3fc",
                    background: "rgba(125,211,252,0.08)",
                    border: "1px solid rgba(125,211,252,0.15)",
                  }}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-white font-bold text-sm mb-5 tracking-wide">Navigate</h5>
            <ul className="space-y-2.5">
              {["RTD Model", "Sectors", "Services", "About", "Contact"].map((l) => (
                <li key={l}>
                  <button
                    onClick={() => scroll(l)}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-sm mb-5 tracking-wide">Connect</h5>
            <ul className="space-y-2.5">
              {[
                {
                  label: "LinkedIn",
                  Icon: LinkedinIcon,
                  href: "https://linkedin.com/company/jis-consultancy",
                },
                {
                  label: "Facebook",
                  Icon: FacebookIcon,
                  href: "https://facebook.com/jisconsultancy",
                },
                {
                  label: "Twitter / X",
                  Icon: TwitterIcon,
                  href: "https://twitter.com/jisconsultancy",
                },
                {
                  label: "info@jisconsultancy.com",
                  Icon: Mail,
                  href: "mailto:info@jisconsultancy.com",
                },
              ].map(({ label, Icon: I, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="flex items-center gap-2 text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    <I size={13} strokeWidth={1.8} /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-slate-800">
          <p className="text-slate-500 text-xs">
            © 2025 JIS Consultancy Pvt Ltd. All rights reserved. Registered in India.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-slate-500 hover:text-slate-300 text-xs transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
