"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { ENQUIRY_OPTIONS } from "@/data/retainer";

const field =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#c9a84c] focus-visible:ring-2 focus-visible:ring-[#c9a84c]/40";
const label = "block text-sm font-semibold text-white/90 mb-1.5";

function Req() {
  return <span className="text-[#f5d88a]" aria-hidden> *</span>;
}

export default function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const services = data.getAll("services").map(String);
    if (!services.length) {
      setStatus("error");
      setMessage("Please choose at least one area you need help with.");
      return;
    }
    setStatus("sending");
    setMessage("");
    const payload = { ...Object.fromEntries(data), services };
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) throw new Error(body?.error);
      form.reset();
      setStatus("sent");
      setMessage("Thanks — your details have been sent. We will reply within one business day.");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error && err.message ? err.message : "We could not send your enquiry. Please email hello@mail.aknexus.co.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="p-7 sm:p-9 rounded-3xl border border-white/10 bg-white/[0.02] space-y-5" noValidate={false}>
      <h2 className="text-xl font-bold text-white">Send project details</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={label}>Name<Req /></label>
          <input id="name" name="name" required maxLength={200} autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Work email<Req /></label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor="company" className={label}>Company / website<Req /></label>
          <input id="company" name="company" required maxLength={300} autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor="companyType" className={label}>Company type<Req /></label>
          <select id="companyType" name="companyType" required defaultValue="" className={field}>
            <option value="" disabled>Select…</option>
            {ENQUIRY_OPTIONS.companyTypes.map((o) => <option key={o} value={o} className="bg-[#050d1f]">{o}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="location" className={label}>Country and timezone<Req /></label>
          <input id="location" name="location" required maxLength={200} placeholder="e.g. Canada, EST" className={field} />
        </div>
      </div>

      <fieldset>
        <legend className={label}>What do you need help with?<Req /></legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
          {ENQUIRY_OPTIONS.services.map((s) => (
            <label key={s} className="flex items-center gap-2.5 p-3 rounded-xl border border-white/10 bg-white/[0.03] text-sm text-white/85 cursor-pointer hover:border-[#c9a84c]/40 has-[:checked]:border-[#c9a84c] has-[:checked]:bg-[rgba(201,168,76,0.08)]">
              <input type="checkbox" name="services" value={s} className="accent-[#c9a84c] w-4 h-4" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor="weeklyHours" className={label}>Weekly hours needed<Req /></label>
          <select id="weeklyHours" name="weeklyHours" required defaultValue="" className={field}>
            <option value="" disabled>Select…</option>
            {ENQUIRY_OPTIONS.weeklyHours.map((o) => <option key={o} value={o} className="bg-[#050d1f]">{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="plan" className={label}>Preferred plan</label>
          <select id="plan" name="plan" defaultValue="" className={field}>
            <option value="">Optional</option>
            {ENQUIRY_OPTIONS.plans.map((o) => <option key={o} value={o} className="bg-[#050d1f]">{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="timeframe" className={label}>Start timeframe<Req /></label>
          <select id="timeframe" name="timeframe" required defaultValue="" className={field}>
            <option value="" disabled>Select…</option>
            {ENQUIRY_OPTIONS.timeframes.map((o) => <option key={o} value={o} className="bg-[#050d1f]">{o}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="tools" className={label}>Current tools / platforms</label>
        <input id="tools" name="tools" maxLength={500} placeholder="Optional — e.g. HubSpot, ClickUp, WordPress" className={field} />
      </div>
      <div>
        <label htmlFor="details" className={label}>Brief description of the work<Req /></label>
        <textarea id="details" name="details" required maxLength={10000} rows={5} className={`${field} resize-y`} />
      </div>

      <button type="submit" disabled={status === "sending"} className="btn-gold w-full justify-center disabled:opacity-60">
        <Send size={17} aria-hidden /> {status === "sending" ? "Sending…" : "Send Project Details"}
      </button>
      <p role="status" aria-live="polite" className={`text-sm ${status === "error" ? "text-red-300" : "text-[#f5d88a]"}`}>
        {message}
      </p>
    </form>
  );
}
