import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Fullscreen preloader.
 * - Ink Navy background
 * - Two-layer logo text (dim base + amber clip-path wipe on top)
 * - Thin progress rule beneath logo
 * - Exit: navy screen splits into two horizontal panels that slide apart
 */
export default function Preloader({ logoText = "JD.", onFinish }) {
  const [phase, setPhase] = useState("filling"); // filling -> holding -> exiting -> done
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const fillTimer = setTimeout(() => setPhase("holding"), 1400);
    const holdTimer = setTimeout(() => setPhase("exiting"), 1400 + 350);
    const exitTimer = setTimeout(() => {
      setVisible(false);
      onFinish?.();
    }, 1400 + 350 + 900);

    return () => {
      clearTimeout(fillTimer);
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
    };
  }, [onFinish]);

  const easeCinematic = [0.65, 0, 0.35, 1];

  return (
    <AnimatePresence>
      {visible && (
        <div
          className="fixed inset-0 z-[100000] overflow-hidden"
          aria-hidden="true"
        >
          {/* Top panel */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-navy flex items-end justify-center overflow-hidden"
            initial={{ y: 0 }}
            animate={phase === "exiting" ? { y: "-100%" } : { y: 0 }}
            transition={{ duration: 0.9, ease: easeCinematic }}
          >
            <LogoStack
              text={logoText}
              phase={phase}
              alignment="bottom"
              easeCinematic={easeCinematic}
            />
          </motion.div>

          {/* Bottom panel */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-navy flex items-start justify-center overflow-hidden"
            initial={{ y: 0 }}
            animate={phase === "exiting" ? { y: "100%" } : { y: 0 }}
            transition={{ duration: 0.9, ease: easeCinematic }}
          >
            <div className="opacity-0 select-none pointer-events-none">
              <span className="text-[14vw] md:text-[8rem] font-display font-black tracking-tight">
                {logoText}
              </span>
            </div>
          </motion.div>

          {/* Progress rule - sits centered, independent of the split panels */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-[3.2rem] md:translate-y-[4.5rem] w-[min(60vw,320px)] h-[2px] bg-white/10 overflow-hidden rounded-full"
            animate={phase === "exiting" ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="h-full bg-amber"
              initial={{ width: "0%" }}
              animate={{ width: phase === "filling" ? "100%" : "100%" }}
              transition={{ duration: 1.4, ease: easeCinematic }}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function LogoStack({ text, phase, easeCinematic }) {
  const isExiting = phase === "exiting";

  return (
    <motion.div
      className="relative pb-10 md:pb-16 select-none"
      animate={
        isExiting ? { scale: 0.86, opacity: 0 } : { scale: 1, opacity: 1 }
      }
      transition={{ duration: 0.6, ease: easeCinematic }}
    >
      {/* Layer 1: dim base text */}
      <span className="block text-[14vw] md:text-[8rem] font-display font-black tracking-tight leading-none text-white/10">
        {text}
      </span>

      {/* Layer 2: amber text revealed via clip-path wipe */}
      <motion.span
        className="absolute inset-0 block text-[14vw] md:text-[8rem] font-display font-black tracking-tight leading-none text-amber"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 1.4, ease: easeCinematic }}
      >
        {text}
      </motion.span>
    </motion.div>
  );
}
