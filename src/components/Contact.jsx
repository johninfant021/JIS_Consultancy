import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Reveal, LinkedinIcon, FacebookIcon, TwitterIcon } from "./utils";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Enter a valid email";
    if (!form.subject.trim()) e.subject = "Required";
    if (!form.message.trim()) e.message = "Required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }
    setSent(true);
  };

  const field = (name, label, type = "text", placeholder = "", required = false, rows = 0) => (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
        {label}
        {required && " *"}
      </label>
      {rows ? (
        <textarea
          rows={rows}
          placeholder={placeholder}
          value={form[name]}
          onChange={(e) => {
            setForm({ ...form, [name]: e.target.value });
            setErrors({ ...errors, [name]: "" });
          }}
          className="w-full rounded-xl px-4 py-3 text-sm text-slate-800 border outline-none transition-all duration-200 resize-vertical placeholder-slate-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
          style={{
            borderColor: errors[name] ? "#fca5a5" : "#e2e8f0",
            background: errors[name] ? "#fff5f5" : "white",
          }}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={form[name]}
          onChange={(e) => {
            setForm({ ...form, [name]: e.target.value });
            setErrors({ ...errors, [name]: "" });
          }}
          className="w-full rounded-xl px-4 py-3 text-sm text-slate-800 border outline-none transition-all duration-200 placeholder-slate-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
          style={{
            borderColor: errors[name] ? "#fca5a5" : "#e2e8f0",
            background: errors[name] ? "#fff5f5" : "white",
          }}
        />
      )}
      {errors[name] && <p className="text-red-400 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  const contactItems = [
    {
      Icon: MapPin,
      label: "Head Office",
      value: "Professional District, India",
      color: "#0057ff",
      bg: "#eff4ff",
    },
    {
      Icon: Phone,
      label: "Phone",
      value: "+91 (XXX) XXX-XXXX",
      color: "#00b8a0",
      bg: "#e6faf8",
    },
    {
      Icon: Mail,
      label: "Email",
      value: "info@jisconsultancy.com",
      color: "#7c3aed",
      bg: "#f3f0ff",
    },
    {
      Icon: Clock,
      label: "Hours",
      value: "Mon–Fri 9 AM–6 PM · Sat 10 AM–4 PM IST",
      color: "#d97706",
      bg: "#fffbeb",
    },
  ];

  return (
    <section id="contact" className="py-28" style={{ background: "#f8fafc" }}>
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="text-center mb-20">
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1.5 rounded-full"
            style={{ color: "#0057ff", background: "#eff4ff" }}
          >
            Let's Connect
          </span>
          <h2
            className="font-black text-slate-900 mb-4"
            style={{
              fontSize: "clamp(2rem,5vw,3.2rem)",
              letterSpacing: "-0.02em",
            }}
          >
            Get In Touch
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Whether you're a candidate seeking global opportunities or an employer building a
            world-class team.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <Reveal>
            <div className="space-y-4">
              {contactItems.map(({ Icon: I, label, value, color, bg }) => (
                <div
                  key={label}
                  className="flex items-center gap-4 p-5 bg-white rounded-2xl border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: bg }}
                  >
                    <I size={18} style={{ color }} strokeWidth={1.8} />
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm">{label}</p>
                    <p className="text-slate-500 text-sm">{value}</p>
                  </div>
                </div>
              ))}
              {/* Social links */}
              <div className="flex gap-3 pt-2">
                {[
                  {
                    Icon: LinkedinIcon,
                    href: "https://linkedin.com/company/jis-consultancy",
                    label: "LinkedIn",
                  },
                  {
                    Icon: FacebookIcon,
                    href: "https://facebook.com/jisconsultancy",
                    label: "Facebook",
                  },
                  {
                    Icon: TwitterIcon,
                    href: "https://twitter.com/jisconsultancy",
                    label: "Twitter",
                  },
                ].map(({ Icon: I, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-all"
                  >
                    <I size={15} strokeWidth={1.8} /> {label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={200}>
            {sent ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-100 shadow-sm">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: "#e6faf8" }}
                >
                  <CheckCircle2 size={32} style={{ color: "#00b8a0" }} strokeWidth={1.8} />
                </div>
                <h3 className="font-black text-slate-900 text-xl mb-2">Message Sent!</h3>
                <p className="text-slate-500 text-sm mb-6">
                  We'll get back to you within one business day.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      subject: "",
                      message: "",
                    });
                    setErrors({});
                  }}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #0057ff, #00b8a0)" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {field("name", "Full Name", "text", "Jane Smith", true)}
                  {field("email", "Email Address", "email", "jane@company.com", true)}
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  {field("phone", "Phone Number", "tel", "+91 XXXXXXXXXX")}
                  {field("subject", "Subject", "text", "How can we help?", true)}
                </div>
                {field("message", "Message", "text", "Tell us about your requirements...", true, 5)}
                <button
                  onClick={handleSubmit}
                  className="w-full py-3.5 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-100 active:scale-[0.99]"
                  style={{ background: "linear-gradient(135deg, #0057ff, #00b8a0)" }}
                >
                  Send Message <ArrowRight size={16} />
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;
