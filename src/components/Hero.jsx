import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      id="home"
      className="relative h-[100vh] w-full overflow-hidden bg-navy"
    >
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/intro.mp4"
        muted
        loop
        playsInline
        preload="metadata"
      />

      {/* Ink navy overlay/gradient for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/90 via-navy/70 to-navy" />
      <div className="absolute inset-0 bg-navy/30" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="font-display leading-[0.95]"
        >
          <span className="block text-4xl md:text-6xl font-bold text-white">
            Hi, I'm a
          </span>
          <span
            className="block text-5xl md:text-8xl font-black mt-1"
            style={{
              WebkitTextStroke: "1.5px #C97A2E",
              color: "transparent",
            }}
          >
            Full Stack Developer
          </span>
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
          className="mt-6 max-w-xl text-cream/90 font-body [text-shadow:0_2px_12px_rgba(0,0,0,0.5)]"
        >
          I build fast, scalable products end-to-end with React.js, Node.js
          and Tailwind CSS — obsessing over performance, clean architecture,
          and interfaces that feel effortless to use.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-full bg-amber px-7 py-3 text-sm font-semibold text-navy transition-transform hover:scale-105"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="rounded-full border border-amber/40 bg-navy/30 px-7 py-3 text-sm font-semibold text-cream backdrop-blur-md transition-colors hover:border-amber"
          >
            Contact Me
          </a>
        </motion.div>

        {/* Hexagonal glass play control */}
        <motion.button
          onClick={togglePlay}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.06 }}
          className="group mt-12 flex flex-col items-center gap-3"
          aria-label={playing ? "Pause reel" : "Play reel"}
        >
          <span
            className="relative flex h-20 w-20 items-center justify-center border border-white/40 bg-white/5 backdrop-blur-md transition-shadow group-hover:shadow-[0_0_30px_rgba(201,122,46,0.6)] group-hover:border-amber/70"
            style={{
              clipPath:
                "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            }}
          >
            {playing ? (
              <Pause className="h-6 w-6 text-cream" />
            ) : (
              <Play className="h-6 w-6 text-cream ml-0.5" />
            )}
          </span>
          <span className="text-[11px] uppercase tracking-[0.25em] text-cream/70 font-mono">
            Play Reel
          </span>
        </motion.button>
      </div>

      {/* Bottom-center scroll arrow, desktop only */}
      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          width="20"
          height="28"
          viewBox="0 0 20 28"
          fill="none"
          className="opacity-60"
        >
          <path
            d="M10 0V26M10 26L2 18M10 26L18 18"
            stroke="#F4EFE3"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </section>
  );
}
