import { motion } from "framer-motion";

const SERVICES = [
  "Web Development",
  "UI/UX Design",
  "Motion & Interaction",
  "Cloud / Backend",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative flex min-h-[50vh] flex-col justify-between bg-navy px-6 pt-20 pb-10"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 md:grid-cols-3"
      >
        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-mist">
            Services
          </h4>
          <ul className="mt-4 space-y-2 font-mono text-sm uppercase text-cream/80">
            {SERVICES.map((s) => (
              <li
                key={s}
                className="transition-colors hover:text-amber cursor-default"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-mist">
            Experience
          </h4>
          <p className="mt-4 font-body text-lg text-cream/90">
            5+ Years of Experience
          </p>
          <a
            href="#projects"
            className="mt-2 inline-block border-b border-cream/40 pb-0.5 font-body text-sm text-cream/80 transition-colors hover:border-amber hover:text-amber"
          >
            View Work
          </a>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-widest text-mist">
            Availability
          </h4>
          <p className="mt-4 font-body text-lg text-cream/90">
            Available Worldwide
          </p>
          <p className="mt-2 font-mono text-sm text-mist">{year}</p>
        </div>
      </motion.div>

      {/* Massive branding text */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="my-16 text-center"
      >
        <span className="group inline-block font-display text-[16vw] font-black leading-none tracking-tight text-cream transition-[filter] duration-500 hover:[filter:drop-shadow(0_0_28px_rgba(201,122,46,0.55))] md:text-[9rem]">
          johndoe
        </span>
      </motion.div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 border-t border-white/10 pt-6 font-mono text-xs text-mist md:flex-row md:justify-between">
        <span>
          &copy; {year} John Doe — Built with React
        </span>
        <a
          href="mailto:hello@johndoe.dev"
          className="border-b border-transparent transition-colors hover:border-amber hover:text-amber"
        >
          hello@johndoe.dev
        </a>
        <a
          href="#"
          className="transition-colors hover:text-amber"
        >
          Privacy Policy
        </a>
      </div>
    </footer>
  );
}
