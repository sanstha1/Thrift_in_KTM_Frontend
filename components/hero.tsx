"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section>
      <div className="overflow-hidden">
        <motion.div
          initial={reduceMotion ? false : { y: -70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative overflow-hidden bg-burgundy px-4 pb-8 pt-10 text-ivory md:pb-10 md:pt-14">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative z-10"
            >
              <p className="mb-5 text-center text-[10px] font-semibold uppercase tracking-[0.4em] text-blush/80 md:text-xs">
                Pre-loved fashion · New possibilities
              </p>

              <h1 className="mx-auto w-fit font-serif text-4xl font-extrabold uppercase leading-tight tracking-tight sm:text-5xl md:text-7xl">
                <span className="block">
                  <span className="text-blush">Thrift</span>{" "}
                  <span className="text-[0.85em]">more.</span>
                </span>
                <span className="block pl-16 md:pl-40">
                  <span className="text-[0.85em]">Spend</span> less.
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mx-auto mt-6 flex max-w-xl flex-col items-center"
            >
              <p className="text-center text-sm leading-relaxed text-ivory/80 md:text-base"></p>

              <div className="mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                <motion.a
                  href="#discover"
                  whileHover={reduceMotion ? {} : { y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-ivory px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-burgundy transition-colors hover:bg-blush"
                >
                  Shop the collection
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="h-4 w-4"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </motion.a>

                <motion.a
                  href="#founder"
                  whileHover={reduceMotion ? {} : { y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center rounded-full border border-ivory/50 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-ivory transition-colors hover:border-blush hover:bg-ivory/10"
                >
                  Our story
                </motion.a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-ivory/20 pt-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ivory/70 sm:gap-x-8 md:text-[10px]"></div>

              <motion.a
                href="#discover"
                animate={reduceMotion ? {} : { y: [0, 6, 0] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mt-7 flex flex-col items-center gap-2 text-blush"
              >
                <span className="text-[9px] font-semibold uppercase tracking-[0.25em]">
                  Scroll to discover more
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-5 w-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 4v15m-6-6 6 6 6-6" />
                </svg>
              </motion.a>
            </motion.div>
          </div>

          <svg
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="block h-12 w-full fill-burgundy md:h-20"
          >
            <path d="M0 0H100V2Q50 18 0 2Z" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}