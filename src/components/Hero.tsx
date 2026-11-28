import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const watermarkY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, shouldReduceMotion ? 0 : 56]
  );

  return (
    <section
      className="hero-section"
      id="top"
      ref={heroRef}
      aria-labelledby="hero-title"
    >
      <div className="hero-grid" aria-hidden="true" />

      <motion.div
        className="hero-watermark"
        style={{ y: watermarkY }}
        aria-hidden="true"
      >
        MONO
      </motion.div>

      <div className="site-container hero-inner">
        <motion.div
          className="hero-content"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          <p className="hero-kicker">
            <span className="kicker-mark" aria-hidden="true" />
            THE MONOCHROME DEX
          </p>

          <h1 className="hero-title" id="hero-title">
            <span>Trade without</span>
            <span>noise.</span>
          </h1>

          <p className="hero-description">
            A minimal DEX for maximal clarity. Swap tokens, provide liquidity,
            earn fees — no clutter, no distractions.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#swap">
              Launch App
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <a className="button button-ghost" href="#how-it-works">
              Read Docs
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-stats" aria-label="Protocol overview">
            <div className="hero-stat">
              <span>Total value locked</span>
              <strong>$1.2B</strong>
            </div>
            <div className="hero-stat">
              <span>24h volume</span>
              <strong>$84M</strong>
            </div>
            <div className="hero-stat">
              <span>Supported networks</span>
              <strong>12 chains</strong>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}