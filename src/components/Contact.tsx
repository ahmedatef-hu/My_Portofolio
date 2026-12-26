"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaInstagram,
  FaTiktok,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";
import {
  CheckCircle2,
  AlertCircle,
  Send,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import ScrollFloat from "@/components/effects/ScrollFloat";
import Magnet from "@/components/effects/Magnet";
import { PROFILE } from "@/data/portfolio";

declare global {
  interface Window {
    emailjs?: {
      init: (publicKey: string) => void;
      sendForm: (
        serviceId: string,
        templateId: string,
        form: HTMLFormElement,
        publicKey: string
      ) => Promise<unknown>;
    };
  }
}

const EMAILJS_CONFIG = {
  publicKey: "YfOnfVLwnwcTZ10N1",
  serviceId: "service_5q2gd1i",
  templateId: "template_s8og90d",
};

const SOCIAL_ICON_MAP = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  Instagram: FaInstagram,
  TikTok: FaTiktok,
  Facebook: FaFacebookF,
};

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    setStatus("sending");
    setFeedback("");

    try {
      if (!window.emailjs) {
        throw new Error("Email service is still loading. Please try again in a moment.");
      }
      window.emailjs.init(EMAILJS_CONFIG.publicKey);
      await window.emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        form,
        EMAILJS_CONFIG.publicKey
      );
      setStatus("success");
      setFeedback("Message sent successfully! I'll get back to you soon.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : "Something went wrong while sending your message. Please email me directly."
      );
    }
  };

  return (
    <section id="contact" className="relative bg-brand py-24 text-Primary md:py-32">
      <div className="container">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-Primary/12 pb-8 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-poppins text-xs font-semibold uppercase tracking-[0.26em] text-coffee sm:text-sm">
              Get In Touch
            </p>
            <h2 className="font-soldier text-[clamp(48px,8.5vw,108px)] font-bold uppercase leading-[0.86] text-Primary">
              <ScrollFloat
                animationDuration={0.95}
                ease="back.inOut(2)"
                scrollStart="top bottom-=10%"
                scrollEnd="center center"
                stagger={0.025}
              >
                NO NEED TO BE SHY
              </ScrollFloat>
            </h2>
          </div>

          <p className="max-w-[340px] font-poppins text-sm leading-relaxed text-Primary/68">
            Have a project, freelance inquiry, or team opportunity? Drop a message and I&apos;ll
            reply directly.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(310px,0.75fr)] lg:gap-10">
          {/* Polished Numbered Form Card (EmailJS untouched) */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col justify-between rounded-[28px] border border-Primary/10 bg-[#f4f2ec]/85 p-6 shadow-[0_24px_60px_rgba(22,22,22,0.06)] sm:p-9"
          >
            <div className="flex flex-col divide-y divide-Primary/12">
              <div className="group pb-6 transition-colors focus-within:border-coffee">
                <label
                  htmlFor="contact-name"
                  className="flex items-center gap-3 font-poppins text-sm font-semibold text-Primary sm:text-[15px]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coffee/12 font-soldier text-sm font-bold text-coffee">
                    01
                  </span>
                  <span>What&apos;s your name? *</span>
                </label>
                <input
                  id="contact-name"
                  name="user_name"
                  type="text"
                  required
                  placeholder="Ahmed Mohamed"
                  className="mt-3 w-full rounded-xl border border-transparent bg-white/75 px-4 py-3 font-poppins text-sm text-Primary placeholder:text-Primary/38 transition-all focus:border-coffee/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-coffee/10 sm:text-base"
                />
              </div>

              <div className="py-6">
                <label
                  htmlFor="contact-email"
                  className="flex items-center gap-3 font-poppins text-sm font-semibold text-Primary sm:text-[15px]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coffee/12 font-soldier text-sm font-bold text-coffee">
                    02
                  </span>
                  <span>What&apos;s your Email? *</span>
                </label>
                <input
                  id="contact-email"
                  name="user_email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-3 w-full rounded-xl border border-transparent bg-white/75 px-4 py-3 font-poppins text-sm text-Primary placeholder:text-Primary/38 transition-all focus:border-coffee/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-coffee/10 sm:text-base"
                />
              </div>

              <div className="py-6">
                <label
                  htmlFor="contact-subject"
                  className="flex items-center gap-3 font-poppins text-sm font-semibold text-Primary sm:text-[15px]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coffee/12 font-soldier text-sm font-bold text-coffee">
                    03
                  </span>
                  <span>What would you like to talk about? *</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Full-Stack Web App / E-Commerce / Freelance Project"
                  className="mt-3 w-full rounded-xl border border-transparent bg-white/75 px-4 py-3 font-poppins text-sm text-Primary placeholder:text-Primary/38 transition-all focus:border-coffee/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-coffee/10 sm:text-base"
                />
              </div>

              <div className="pt-6">
                <label
                  htmlFor="contact-message"
                  className="flex items-center gap-3 font-poppins text-sm font-semibold text-Primary sm:text-[15px]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coffee/12 font-soldier text-sm font-bold text-coffee">
                    04
                  </span>
                  <span>Your message *</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your idea, timeline, and goals..."
                  className="mt-3 w-full resize-none rounded-xl border border-transparent bg-white/75 px-4 py-3 font-poppins text-sm text-Primary placeholder:text-Primary/38 transition-all focus:border-coffee/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-coffee/10 sm:text-base"
                />
              </div>
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-6 flex items-center gap-2.5 rounded-2xl border px-4 py-3 font-poppins text-sm font-medium ${
                  status === "success"
                    ? "border-emerald-700/25 bg-emerald-700/10 text-emerald-900"
                    : "border-coffee/35 bg-coffee/10 text-coffee"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-Primary/10 pt-6">
              <Magnet padding={20} magnetStrength={4}>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="hover-this group inline-flex items-center gap-3 rounded-full bg-coffee px-8 py-3.5 font-poppins text-xs font-semibold uppercase tracking-[0.16em] text-brand ring-1 ring-coffee ring-offset-4 ring-offset-[#f4f2ec] transition-all duration-300 hover:bg-Primary hover:ring-Primary disabled:opacity-60 sm:text-sm"
                >
                  <span>{status === "sending" ? "Sending..." : "Send Message"}</span>
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </Magnet>

              <p className="font-poppins text-xs text-Primary/55">
                Usually replies within 24 hours
              </p>
            </div>
          </form>

          {/* Right Dark Contact Info Card */}
          <aside className="flex flex-col justify-between gap-10 rounded-[28px] border border-Primary/15 bg-Primary p-7 text-brand shadow-[0_24px_60px_rgba(22,22,22,0.18)] sm:p-9">
            <div>
              <div className="flex items-center justify-between border-b border-brand/10 pb-6">
                <div>
                  <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.22em] text-coffee">
                    Direct Contact
                  </p>
                  <h3 className="mt-1 font-soldier text-4xl font-bold uppercase leading-none text-brand">
                    Let&apos;s Connect
                  </h3>
                </div>
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-coffee text-brand"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-6">
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-coffee">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.2em] text-brand/55">
                      Location
                    </p>
                    <p className="mt-0.5 font-poppins text-sm font-semibold text-brand sm:text-[15px]">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-coffee">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.2em] text-brand/55">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 inline-block break-all font-poppins text-sm font-semibold text-brand transition-colors hover:text-[#FF4D5A] sm:text-[15px]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-coffee">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-poppins text-[11px] font-semibold uppercase tracking-[0.2em] text-brand/55">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-0.5 inline-block font-poppins text-sm font-semibold text-brand transition-colors hover:text-[#FF4D5A] sm:text-[15px]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="mb-4 font-poppins text-[11px] font-semibold uppercase tracking-[0.22em] text-brand/55">
                Follow &amp; Connect
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {PROFILE.socials.map((social) => {
                  const Icon = SOCIAL_ICON_MAP[social.label as keyof typeof SOCIAL_ICON_MAP];
                  if (!Icon) return null;
                  return (
                    <Magnet key={social.label} padding={12} magnetStrength={3}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={social.label}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-brand/20 bg-brand/[0.06] text-brand transition-all duration-300 hover:-translate-y-0.5 hover:border-coffee hover:bg-coffee hover:text-brand"
                      >
                        <Icon className="text-[16px] text-current" />
                      </a>
                    </Magnet>
                  );
                })}
                <Magnet padding={12} magnetStrength={3}>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-brand/20 bg-brand/[0.06] text-brand transition-all duration-300 hover:-translate-y-0.5 hover:border-coffee hover:bg-coffee hover:text-brand"
                  >
                    <FaWhatsapp className="text-[17px] text-current" />
                  </a>
                </Magnet>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
