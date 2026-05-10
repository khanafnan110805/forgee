"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const PROJECT_TYPES = ["MVP", "Redesign", "Feature build", "Design only", "Discovery sprint", "Ongoing retainer", "Other"];
const BUDGETS = ["— Pick one —", "Under €20k", "€20k – €50k", "€50k – €100k", "€100k – €200k", "€200k+", "Let's discuss equity"];

interface FormState {
  name: string; email: string; company: string;
  projectType: string; budget: string; message: string;
}

const initial: FormState = { name: "", email: "", company: "", projectType: "MVP", budget: "— Pick one —", message: "" };

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (form.message.trim().length < 20) e.message = "Tell us a bit more (min 20 chars)";
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name as keyof FormState]) setErrors(e => { const n = { ...e }; delete n[name as keyof FormState]; return n; });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center text-center min-h-[420px] py-16">
        <div className="w-14 h-14 bg-[#d4ff00] flex items-center justify-center mb-6">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M5 12l5 5L20 7" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h3 className="text-white font-black text-2xl mb-3">Message sent.</h3>
        <p className="text-[#666] text-sm max-w-[260px] leading-relaxed">
          A founder reads every message. Expect a reply within one business day.
        </p>
      </div>
    );
  }

  const input = "w-full bg-transparent border border-[#222] text-white placeholder-[#333] px-4 py-3.5 text-sm focus:outline-none focus:border-[#d4ff00] transition-colors duration-150 rounded-none";
  const label = "block text-[#555] text-[10px] tracking-[0.13em] uppercase font-medium mb-2";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Name + Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={label} htmlFor="cf-name">
            Your Name <span className="text-[#d4ff00]">*</span>
          </label>
          <input id="cf-name" name="name" type="text" autoComplete="name"
            placeholder="Maya Okafor" value={form.name} onChange={handleChange}
            className={`${input} ${errors.name ? "border-red-500/50" : ""}`} />
          {errors.name && <p className="text-red-400 text-[11px] mt-1.5">{errors.name}</p>}
        </div>
        <div>
          <label className={label} htmlFor="cf-email">
            Email <span className="text-[#d4ff00]">*</span>
          </label>
          <input id="cf-email" name="email" type="email" autoComplete="email"
            placeholder="you@company.com" value={form.email} onChange={handleChange}
            className={`${input} ${errors.email ? "border-red-500/50" : ""}`} />
          {errors.email && <p className="text-red-400 text-[11px] mt-1.5">{errors.email}</p>}
        </div>
      </div>

      {/* Company */}
      <div>
        <label className={label} htmlFor="cf-company">Company / Project (Optional)</label>
        <input id="cf-company" name="company" type="text" placeholder="Northwind"
          value={form.company} onChange={handleChange} className={input} />
      </div>

      {/* Project type + budget */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className={label} htmlFor="cf-projectType">Project Type</label>
          <select id="cf-projectType" name="projectType" value={form.projectType}
            onChange={handleChange}
            className={`${input} cursor-pointer bg-[#0d0d0d] appearance-none`}>
            {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="cf-budget">Budget Range (Optional)</label>
          <select id="cf-budget" name="budget" value={form.budget}
            onChange={handleChange}
            className={`${input} cursor-pointer bg-[#0d0d0d] appearance-none`}>
            {BUDGETS.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label className={label} htmlFor="cf-message">
          Tell Us About the Project <span className="text-[#d4ff00]">*</span>
        </label>
        <textarea id="cf-message" name="message" rows={7}
          placeholder="What are you trying to ship? What have you tried? What's the deadline that's making this urgent?"
          value={form.message} onChange={handleChange}
          className={`${input} resize-none ${errors.message ? "border-red-500/50" : ""}`} />
        {errors.message && <p className="text-red-400 text-[11px] mt-1.5">{errors.message}</p>}
      </div>

      {/* Submit */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
        <p className="text-[#333] text-xs">By submitting, you agree to be contacted about this enquiry.</p>
        <button type="submit"
          className="inline-flex items-center gap-2 bg-[#d4ff00] text-black font-bold text-xs tracking-[0.12em] uppercase px-6 py-4 hover:bg-[#c8f500] active:scale-[0.98] transition-all duration-150 cursor-pointer flex-shrink-0">
          SEND MESSAGE <ArrowUpRight size={13} strokeWidth={2.5} />
        </button>
      </div>
    </form>
  );
}
