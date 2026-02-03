import { motion } from "framer-motion";
import navrajPhoto from "@/assets/navraj.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 dot-pattern opacity-30" />

      {/* Floating gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full pt-24 pb-16">
        {/* HERO IMAGE CARD */}
        <div className="relative w-full h-[60vh] md:h-[70vh] rounded-3xl border border-border overflow-hidden bg-secondary/50 shadow-xl">
          {/* Background Image */}
          <img
            src={navrajPhoto}
            alt="Navraj Bhusal"
            className="absolute inset-0 w-full h-full object-cover object-center"
            draggable={false}
          />

          {/* Soft overlay for contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/55 via-background/15 to-background/0" />

          {/* From Nepal badge (TOP LEFT) */}
          <motion.div
            className="absolute left-4 md:left-8 top-4 md:top-8 z-20"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="px-4 py-3 rounded-xl bg-foreground text-background shadow-elevated">
              <span className="text-xs opacity-70">From</span>
              <div className="flex items-center gap-2 font-semibold">
                <span>Nepal</span>
                <span className="text-lg">🇳🇵</span>
              </div>
            </div>
          </motion.div>

          {/* Open to work badge (BOTTOM RIGHT) */}
          <motion.div
            className="absolute bottom-4 md:bottom-8 right-4 md:right-8 z-20"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-background/80 backdrop-blur-md border border-border shadow-card">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-mono text-foreground/80">
                Open to work
              </span>
            </div>
          </motion.div>
        </div>

        {/* NAME + TAGLINE + CTAs */}
        <motion.div
          className="mt-10 md:mt-12 text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          {/* Role label */}
          <p className="text-xs md:text-sm font-mono tracking-[0.25em] uppercase text-primary mb-3">
            Data Analyst
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            Navraj Bhusal
          </h1>

          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Turning raw data into clear, actionable insights using Python, SQL,
            Power BI, and Azure.
          </p>

          {/* Tech stack pill */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <span className="px-3 py-1 rounded-full border border-border text-xs md:text-sm text-muted-foreground bg-background/80">
              Python · SQL · Power BI · Azure
            </span>
          </div>

          {/* Call-to-action buttons */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-primary text-primary-foreground text-sm md:text-base font-medium shadow-md hover:brightness-110 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full border border-border bg-background/90 text-sm md:text-base font-medium text-foreground hover:bg-muted/70 transition"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
