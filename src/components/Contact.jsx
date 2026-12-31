"use client";

import { useState } from "react";
import { appEmail, appName, appPhone, appPhone2, tagLine } from "@/constants/appName.";
import { Icon } from "@iconify/react";
import Contact3DScene from "./Contact3DScene";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      const textData = await res.text();
      let data = {};

      try {
        data = JSON.parse(textData);
      } catch {
        throw new Error(
          "Server returned an invalid response. Please try restarting your dev server."
        );
      }

      if (!res.ok) {
        throw new Error(
          data.error || "Something went wrong while sending the inquiry."
        );
      }

      setStatus({
        type: "success",
        message:
          "Inquiry processed successfully. Our team will respond within 24 hours.",
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      setStatus({
        type: "error",
        message: err.message || "Failed to deliver inquiry specifications.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[var(--sf-bg)] text-[color:var(--sf-text)] overflow-hidden border-t border-[var(--sf-border)] transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 rounded-3xl overflow-hidden border border-[var(--sf-border)] shadow-[var(--sf-card-shadow)] bg-[var(--sf-surface)]">
          {/* --- LEFT SIDE: INTERACTIVE 3D GLOBAL ATELIER STAGE --- */}
          <div className="md:col-span-5 p-4 bg-[var(--sf-surface)]">
            <div
              className="relative w-full min-h-[460px] md:h-full md:min-h-[580px] rounded-2xl overflow-hidden flex flex-col justify-between p-8 border border-white/15 select-none"
              style={{
                backgroundColor: "#0A0A0C",
                backgroundImage:
                  "linear-gradient(135deg, #0A0A0C 0%, #2B0709 55%, #9B1218 100%)",
              }}
            >
              {/* Explicit full-bleed background layer (guards against flex/WebGL clip glitches) */}
              <div
                aria-hidden="true"
                className="pointer-events-none"
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 0,
                  backgroundColor: "#0A0A0C",
                  backgroundImage:
                    "radial-gradient(circle at 50% 42%, rgba(220, 38, 38, 0.28) 0%, transparent 58%), linear-gradient(135deg, #0A0A0C 0%, #2B0709 55%, #9B1218 100%)",
                }}
              />

              {/* Architectural Crimson Grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none"
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 0,
                  opacity: 0.65,
                  backgroundSize: "40px 40px",
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                }}
              />

              {/* Live 3D Global Sculpture (with graceful orbital SVG fallback) */}
              <Contact3DScene />

              {/* Top Overlay Badges */}
              <div className="relative z-10 flex items-center justify-between gap-2 pointer-events-none">
                <span className="text-[10px] bg-white text-[#0A0A0C] font-bold tracking-[0.18em] uppercase px-3.5 py-1.5 rounded-full shadow-sm whitespace-nowrap">
                  Worldwide Shipping
                </span>

                <span className="text-[9px] bg-black/35 text-zinc-100 font-semibold tracking-[0.18em] uppercase px-3 py-1.5 rounded-full border border-white/25 flex items-center gap-1.5 whitespace-nowrap shrink-0">
                  <Icon icon="ri:drag-move-2-line" className="text-xs" />
                  360° Spin
                </span>
              </div>

              {/* Bottom Identity Lockup */}
              <div className="relative z-10 mt-auto pointer-events-none">
                <h3 className="font-editorial font-semibold tracking-tight text-4xl lg:text-5xl text-white leading-[1.02] drop-shadow-sm">
                  {appName.split(" ")[0]}{" "}
                  <span className="italic font-normal text-red-200">
                    {appName.split(" ").slice(1).join(" ")}
                  </span>
                </h3>
                <p className="text-[10px] font-sans font-semibold tracking-[0.22em] text-zinc-100 uppercase mt-3 border-t border-white/25 pt-3">
                  {tagLine} • Sialkot, Pakistan
                </p>
              </div>
            </div>
          </div>

          {/* --- RIGHT SIDE: CLEAN LUMINOUS FORM --- */}
          <div className="md:col-span-7 p-8 md:p-14 flex flex-col justify-center bg-[var(--sf-surface)]">
            <div className="mb-3 flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[var(--sf-btn-bg)]" />
              <span className="text-[color:var(--sf-btn-bg)] text-[10px] uppercase tracking-[0.32em] font-bold">
                Contact Our Team
              </span>
            </div>

            <h2 className="text-3xl md:text-5xl font-editorial font-bold tracking-tight mb-8 text-[color:var(--sf-text)] leading-none">
              Start Your{" "}
              <span className="italic font-semibold text-[color:var(--sf-text-subtle)]">
                Custom Order
              </span>
            </h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)]">
                  Your Name / Brand Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] px-4 py-3 rounded-xl text-sm focus:border-[var(--sf-border-hover)] focus:outline-none transition-all duration-200 text-[color:var(--sf-text)]"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)]">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] px-4 py-3 rounded-xl text-sm focus:border-[var(--sf-border-hover)] focus:outline-none transition-all duration-200 text-[color:var(--sf-text)]"
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)]">
                  WhatsApp / Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] px-4 py-3 rounded-xl text-sm focus:border-[var(--sf-border-hover)] focus:outline-none transition-all duration-200 text-[color:var(--sf-text)]"
                />
              </div>

              <div className="md:col-span-2 flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)]">
                  What Do You Want To Manufacture?
                </label>
                <textarea
                  rows={3}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="bg-[var(--sf-bg-soft)] border border-[var(--sf-border)] px-4 py-3 rounded-xl text-sm focus:border-[var(--sf-border-hover)] focus:outline-none transition-all duration-200 text-[color:var(--sf-text)] resize-none"
                />
              </div>

              <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4 mt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="md:w-max px-10 py-4 bg-[var(--sf-btn-bg)] hover:bg-[var(--sf-btn-hover)] disabled:opacity-50 text-[color:var(--sf-btn-text)] text-[11px] uppercase tracking-[0.26em] font-bold transition-all duration-300 cursor-pointer border-0 rounded-full shadow-md hover:scale-[1.01]"
                >
                  {loading ? "Processing..." : "Send Inquiry"}
                </button>

                {status.message && (
                  <p
                    className={`text-xs tracking-wide font-semibold ${
                      status.type === "success"
                        ? "text-[color:var(--sf-text)]"
                        : "text-rose-600"
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>
            </form>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t border-[var(--sf-border)]">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)] mb-1.5">
                  WhatsApp Lines
                </p>
                <div className="flex flex-col gap-1">
                  <a
                    href={`https://wa.me/${appPhone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs tracking-wide font-semibold text-[color:var(--sf-text)] hover:text-[color:var(--sf-btn-bg)] transition"
                  >
                    {appPhone}
                  </a>
                  <a
                    href={`https://wa.me/${appPhone2.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs tracking-wide font-semibold text-[color:var(--sf-text)] hover:text-[color:var(--sf-btn-bg)] transition"
                  >
                    {appPhone2}
                  </a>
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)] mb-1.5">
                  Corporate Email
                </p>
                <a
                  href={`mailto:${appEmail}`}
                  className="text-xs tracking-wide font-semibold text-[color:var(--sf-text)] hover:text-[color:var(--sf-btn-bg)] transition break-all"
                >
                  {appEmail}
                </a>
              </div>
              <div className="min-w-0 sm:col-span-2 pt-4 border-t border-[var(--sf-border)]/70">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[color:var(--sf-text-subtle)] mb-1">
                  Global HQ Network
                </p>
                <p className="text-xs tracking-wide font-semibold text-[color:var(--sf-text)]">
                  Sialkot, Punjab, Pakistan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
