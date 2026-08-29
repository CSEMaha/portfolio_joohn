import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Define",
    desc: "Align on goals, scope, and success metrics before a line of code is written.",
    side: "left",
  },
  {
    n: "02",
    title: "Design",
    desc: "Wireframes and prototypes that map the experience end to end.",
    side: "right",
  },
  {
    n: "03",
    title: "Build",
    desc: "Clean, tested, production-grade code shipped in tight iterations.",
    side: "left",
  },
  {
    n: "04",
    title: "Launch",
    desc: "Deploy, monitor, and hand over a system your team can own.",
    side: "right",
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.3"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7F5EF] px-6 py-28"
      style={{
        backgroundImage:
          "linear-gradient(rgba(16,19,31,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(16,19,31,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full border border-navy/15 bg-white px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-navy/70">
          How we work
        </span>

        <div className="relative mt-6 inline-block">
          <h2 className="font-display text-4xl font-bold text-navy md:text-5xl">
            Let us show you how we drive your brand to new heights
          </h2>
          <svg
            className="absolute -right-16 top-full hidden w-20 -rotate-6 text-amber md:block"
            viewBox="0 0 100 60"
            fill="none"
          >
            <path
              d="M4 4C30 20 55 8 92 40M92 40L74 34M92 40L84 56"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="4 5"
            />
          </svg>
        </div>

        <p className="mx-auto mt-6 max-w-xl font-body text-navy/60">
          A simple, repeatable process that keeps every project honest — from
          the first sketch to the day it ships.
        </p>
      </div>

      {/* Curved dashed path + cards */}
      <div className="relative mx-auto mt-24 max-w-4xl">
        <svg
          className="absolute left-1/2 top-0 hidden h-full w-24 -translate-x-1/2 md:block"
          viewBox="0 0 100 900"
          fill="none"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M50 0C50 100 10 130 10 230C10 330 90 330 90 430C90 530 10 530 10 630C10 730 90 730 90 900"
            stroke="#10131F"
            strokeWidth="2"
            strokeDasharray="8 10"
            fill="none"
            style={{ pathLength }}
          />
        </svg>

        <div className="relative flex flex-col gap-14 md:gap-4">
          {STEPS.map((step, i) => (
            <StepCard key={step.n} step={step} index={i} />
          ))}
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0, rotate: -4, y: 12 }}
        whileInView={{ opacity: 1, rotate: -3, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mt-24 text-center font-display text-2xl italic text-navy/70"
      >
        Ready to be delivered!
      </motion.p>
    </section>
  );
}

function StepCard({ step, index }) {
  const alignDesktop =
    step.side === "left" ? "md:mr-auto md:pr-16" : "md:ml-auto md:pl-16";
  const rotate = index % 2 === 0 ? -2 : 2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative w-full md:w-[46%] ${alignDesktop}`}
      style={{ rotate }}
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-navy/10 bg-white p-7 shadow-[0_20px_45px_-20px_rgba(16,19,31,0.25)] transition-colors duration-500 group-hover:bg-amber">
        {/* hole-punch detail */}
        <span className="absolute left-6 top-4 h-2.5 w-2.5 rounded-full bg-[#F7F5EF] ring-1 ring-navy/10" />

        <span className="font-display text-4xl italic text-navy/15 transition-colors duration-500 group-hover:text-navy/40">
          {step.n}
        </span>
        <h3 className="mt-2 font-display text-2xl font-bold text-navy transition-colors duration-500">
          {step.title}
        </h3>
        <p className="mt-2 font-body text-sm text-navy/60 transition-colors duration-500 group-hover:text-navy/80">
          {step.desc}
        </p>

        {/* darker amber overlay on activation */}
        <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
      </div>
    </motion.div>
  );
}
