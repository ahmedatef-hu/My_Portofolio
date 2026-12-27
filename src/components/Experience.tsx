"use client";

import { motion } from "motion/react";
import { Briefcase, Calendar } from "lucide-react";
import ScrollFloat from "@/components/effects/ScrollFloat";
import { EXPERIENCE } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-x-clip py-24 text-brand md:py-32"
    >
      <div id="ExperienceBand" className="relative rounded-[32px] mx-2 sm:mx-4 md:mx-6 px-4 py-20 sm:px-8 md:py-28">
        <div className="container relative z-10">
          <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-poppins text-xs font-semibold uppercase tracking-[0.26em] text-coffee sm:text-sm">
                Career &amp; Training
              </p>
              <h2 className="font-soldier text-[clamp(48px,8vw,104px)] font-bold uppercase leading-[0.86] text-brand">
                <ScrollFloat
                  animationDuration={0.95}
                  ease="back.inOut(2)"
                  scrollStart="top bottom-=10%"
                  scrollEnd="center center"
                  stagger={0.025}
                >
                  EXPERIENCE
                </ScrollFloat>
              </h2>
            </div>

            <p className="max-w-[360px] font-poppins text-sm leading-relaxed text-brand/70">
              Hands-on production engineering, cross-functional frontend training, and algorithmic
              problem solving in C++.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {EXPERIENCE.map((item, idx) => (
              <motion.article
                key={item.index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="experience-card group flex flex-col justify-between rounded-[24px] border border-brand/15 bg-brand/[0.06] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-coffee/60 hover:bg-brand/[0.09]"
              >
                <div>
                  <div className="experience-card__top flex items-center justify-between gap-4 border-b border-brand/10 pb-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-coffee/20 text-coffee">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <span className="font-soldier text-4xl font-bold leading-none text-brand/20 transition-colors group-hover:text-coffee/60">
                      {item.index}
                    </span>
                  </div>

                  <h3 className="mt-6 font-soldier text-[34px] font-bold uppercase leading-[0.95] text-brand">
                    {item.role}
                  </h3>
                  <p className="mt-2 font-poppins text-sm font-semibold text-coffee">
                    {item.company}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-2 font-poppins text-xs font-medium text-brand/60">
                    <Calendar className="h-3.5 w-3.5 text-coffee" />
                    <span>{item.period}</span>
                  </p>

                  <ul className="mt-6 flex flex-col gap-3">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 font-poppins text-[13.5px] leading-[1.6] text-brand/80"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-coffee" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
