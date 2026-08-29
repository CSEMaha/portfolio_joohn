import { motion } from "framer-motion";
import profilePhoto from "../assets/profile.png";

const skills = ["React", "Node.js", "MongoDB"];

const glyphs = [
  { text: "</>", top: "8%", left: "4%", delay: 0 },
  { text: "{}", top: "18%", right: "6%", delay: 0.6 },
  { text: "/>", bottom: "14%", left: "10%", delay: 1.1 },
];

export default function About() {
  return (
    <section id="about" className="relative bg-navy px-6 pt-28 pb-40 md:pt-36">
      {/* floating amber cursor/bracket glyphs */}
      {glyphs.map((g, i) => (
        <span
          key={i}
          className="pointer-events-none absolute hidden font-mono text-2xl text-amber/60 animate-pulseGlyph md:block"
          style={{
            top: g.top,
            left: g.left,
            right: g.right,
            bottom: g.bottom,
            animationDelay: `${g.delay}s`,
          }}
        >
          {g.text}
        </span>
      ))}

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 md:grid-cols-2">
        {/* Left: floating terminal card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-sm"
        >
          <motion.div
            whileHover={{ y: -8, rotate: -1 }}
            className="rotate-[-3deg] overflow-hidden rounded-2xl border border-white/10 bg-navy-light shadow-[0_25px_60px_-15px_rgba(201,122,46,0.25)]"
          >
            {/* window chrome */}
            <div className="flex items-center gap-2 border-b border-white/10 bg-black/20 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="ml-3 font-mono text-xs text-mist">
                about.dev
              </span>
            </div>
            <div className="p-4">
              <img
                src={profilePhoto}
                alt="Portrait at desk"
                className="w-full rounded-lg object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Right: copy */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-5xl font-black text-amber md:text-6xl">
            Hello!
          </h2>
          <p className="mt-6 max-w-lg font-body text-cream/85">
            I'm{" "}
            <span className="font-bold uppercase text-white">John Doe</span>,
            a full stack developer who turns product ideas into fast,
            reliable software. I care about clean architecture as much as
            pixel-perfect interfaces — the kind of craft that shows up in
            load times, not just screenshots.
          </p>
          <p className="mt-4 max-w-lg font-body text-mist">
            Based on strong fundamentals in JavaScript and a habit of
            shipping, I partner with teams end-to-end: from database schema
            to the last micro-interaction.
          </p>

          <div id="skills" className="mt-10 flex flex-wrap gap-6">
            {skills.map((skill) => (
              <motion.div
                key={skill}
                whileHover={{ scale: 1.08, y: -4 }}
                className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-4 [filter:drop-shadow(0_6px_16px_rgba(201,122,46,0.25))]"
              >
                <span className="font-mono text-xs uppercase tracking-widest text-cream/70">
                  {skill}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom wave divider */}
      <svg
        className="absolute -bottom-1 left-0 w-full text-navy"
        viewBox="0 0 1440 120"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M0 64C240 112 480 0 720 32C960 64 1200 112 1440 64V120H0V64Z"
          fill="currentColor"
        />
      </svg>
    </section>
  );
}
