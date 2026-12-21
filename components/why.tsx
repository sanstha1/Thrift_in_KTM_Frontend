
"use client";

import { motion, useReducedMotion } from "framer-motion";

const intro =
  "At Thrift in KTM, we believe great style shouldn’t come with a high price tag. That’s why we bring you carefully selected pre-loved clothing that combines affordability, quality, and individuality.";

const detail =
  "Every piece is chosen to help you discover unique styles, express your personality, and give clothes a second chance.";

function Words({ text }: { text: string }) {
  const words = text.split(" ");

  return (
    <>
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0 },
          }}
          className="inline-block"
          style={{ marginRight: "0.28em" }}
        >
          {word}
        </motion.span>
      ))}
    </>
  );
}

export default function Why() {
  const reduceMotion = useReducedMotion();

  const textReveal = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.035,
      },
    },
  };

  return (
    <section id="why" className="bg-bg px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-14 md:grid-cols-[2fr_3fr] md:gap-20">
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 35, rotate: -8 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
            rotate: -3,
          }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="relative mx-auto w-64 pt-16"
        >
          <motion.div
            animate={
              reduceMotion
                ? {}
                : {
                    rotate: [-3, 1, -3],
                  }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={
              reduceMotion
                ? {}
                : {
                    rotate: 3,
                    transition: { duration: 0.3 },
                  }
            }
            className="relative"
          >
            <svg
              viewBox="0 0 100 120"
              aria-hidden="true"
              className="absolute left-1/2 -top-18 z-10 h-28 w-24 -translate-x-1/2 fill-none stroke-ink/60"
            >
              <path
                d="M50 110 C20 80 25 20 50 8 C75 20 80 80 50 110"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="drop-shadow-xl">
              <div className="relative bg-burgundy px-8 pb-10 pt-24 text-center text-ivory [clip-path:polygon(50%_0,100%_18%,100%_100%,0_100%,0_18%)]">
                <span className="absolute left-1/2 top-4 size-5 -translate-x-1/2 rounded-full bg-bg" />

                <p className="font-serif text-3xl font-bold leading-snug">
                  <span className="block">Good style.</span>
                  <span className="block">Better choices.</span>
                </p>

                <p className="mt-6 border-t border-dashed border-ivory/50 pt-6 text-sm leading-relaxed">
                  A second life for every piece.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="text-center md:text-left">
          <motion.h2
            variants={textReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="font-serif text-4xl font-bold text-ink md:text-5xl"
          >
            <Words text="Why Thrift in KTM?" />
          </motion.h2>

          <motion.p
            variants={textReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80"
          >
            <Words text={intro} />
          </motion.p>

          <motion.p
            variants={textReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80"
          >
            <Words text={detail} />
          </motion.p>
        </div>
      </div>
    </section>
  );
}
