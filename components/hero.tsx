"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

function StitchedIllustration() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: reduceMotion ? 0 : 1,
        delay: reduceMotion ? 0 : 0.4,
      }}
      className="pointer-events-none absolute -left-8 top-8 z-0 hidden h-[85%] w-[160px] select-none text-ivory/70 lg:block xl:w-[190px] 2xl:left-0 2xl:w-[220px]"
    >
      <svg
        viewBox="0 0 220 600"
        fill="none"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <mask id="hero-thread-mask">
            <motion.path
              d="M-20 15 C30 105 65 90 100 65 C145 30 180 85 166 130 C148 185 45 182 37 255 C29 322 115 360 131 304 C147 248 66 283 79 349 C88 411 165 428 145 486 C128 541 42 544 49 515 C56 480 112 506 152 536"
              stroke="white"
              strokeWidth="8"
              strokeLinecap="round"
              initial={
                reduceMotion
                  ? false
                  : { pathLength: 0 }
              }
              animate={{ pathLength: 1 }}
              transition={{
                duration: reduceMotion ? 0 : 2.8,
                delay: reduceMotion ? 0 : 0.6,
                ease: "easeInOut",
              }}
            />
          </mask>
        </defs>

        <path
          d="M-20 15 C30 105 65 90 100 65 C145 30 180 85 166 130 C148 185 45 182 37 255 C29 322 115 360 131 304 C147 248 66 283 79 349 C88 411 165 428 145 486 C128 541 42 544 49 515 C56 480 112 506 152 536"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="6 7"
          strokeLinecap="round"
          mask="url(#hero-thread-mask)"
        />

        <motion.g
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: -8 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.8,
          }}
        >
          <g transform="translate(146 82) rotate(34)">
            <path
              d="M0 -28 C-5 -28 -5 -17 -4 -8 L0 82 L4 -8 C5 -17 5 -28 0 -28Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            <ellipse
              cx="0"
              cy="-17"
              rx="1.8"
              ry="6"
              stroke="currentColor"
              strokeWidth="1.2"
            />

            <path
              d="M0 -6 L0 72"
              stroke="currentColor"
              strokeWidth="0.8"
              opacity="0.45"
            />
          </g>
        </motion.g>

        <motion.g
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 10 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            delay: reduceMotion ? 0 : 1.8,
          }}
        >
          <g
            transform="translate(156 510) rotate(17)"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <ellipse cx="0" cy="0" rx="28" ry="10" />

            <ellipse
              cx="0"
              cy="0"
              rx="8"
              ry="3"
            />

            <path d="M-28 0V7C-28 13 28 13 28 7V0" />

            <path d="M-20 12L-20 62" />

            <path d="M20 12L20 62" />

            {Array.from({ length: 14 }).map((_, index) => (
              <path
                key={index}
                d={`M-20 ${13 + index * 3.5} Q0 ${
                  23 + index * 3.5
                } 20 ${13 + index * 3.5}`}
                strokeWidth="1.2"
              />
            ))}

            <ellipse
              cx="0"
              cy="66"
              rx="28"
              ry="10"
            />

            <path d="M-28 66V73C-28 79 28 79 28 73V66" />
          </g>
        </motion.g>
      </svg>
    </motion.div>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="overflow-hidden">
      <motion.div
        initial={
          reduceMotion ? false : { y: -70, opacity: 0 }
        }
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 0.9,
          ease,
        }}
        className="relative isolate"
      >
        <div className="relative bg-burgundy text-ivory">
          <StitchedIllustration />

          <div className="relative mx-auto flex max-w-[1320px] flex-col items-center justify-center px-5 pt-12 md:min-h-[480px] md:flex-row md:px-8 md:pt-0 lg:min-h-[520px] lg:px-12">
            <div className="relative z-20 w-full shrink-0 md:w-[70%] md:py-12">
              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 35 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 1,
                  delay: reduceMotion ? 0 : 0.2,
                  ease,
                }}
              >
                <p className="mb-5 text-center text-[10px] font-semibold uppercase tracking-[0.35em] text-blush/80 md:text-xs">
                  Pre-loved fashion · New possibilities
                </p>

                <h1 className="mx-auto w-fit font-serif text-[clamp(2.4rem,6.2vw,7rem)] font-extrabold uppercase leading-[1.05] tracking-tight">
                  <span className="block whitespace-nowrap">
                    <span className="text-blush">
                      Thrift
                    </span>{" "}
                    <span className="text-[0.85em]">
                      more.
                    </span>
                  </span>

                  <span className="block whitespace-nowrap pl-8 sm:pl-12 md:pl-20 lg:pl-32">
                    <span className="text-[0.85em]">
                      Spend
                    </span>{" "}
                    less.
                  </span>
                </h1>
              </motion.div>

              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.8,
                  delay: reduceMotion ? 0 : 0.5,
                  ease,
                }}
                className="mx-auto mt-8 flex max-w-xl flex-col items-center"
              >
                <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
                  <motion.a
                    href="#discover"
                    whileHover={
                      reduceMotion ? {} : { y: -3 }
                    }
                    whileTap={
                      reduceMotion ? {} : { scale: 0.97 }
                    }
                    className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-ivory px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-burgundy transition-colors hover:bg-blush focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
                  >
                    Shop the collection
                  </motion.a>

                  <motion.a
                    href="#founder"
                    whileHover={
                      reduceMotion ? {} : { y: -3 }
                    }
                    whileTap={
                      reduceMotion ? {} : { scale: 0.97 }
                    }
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-ivory/50 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-ivory transition-colors hover:border-blush hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
                  >
                    Our story
                  </motion.a>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: 30 }
              }
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 1.2,
                delay: reduceMotion ? 0 : 0.3,
                ease,
              }}
              className="pointer-events-none relative z-10 mt-8 h-[320px] w-full shrink-0 select-none sm:h-[380px] md:-ml-[8%] md:mt-6 md:h-[440px] md:w-[38%] lg:h-[500px]"
            >
              <Image
                src="/images/thrift-hero-2.webp"
                alt="Woman wearing a curated pre-loved fashion outfit"
                fill
                priority
                draggable={false}
                sizes="(max-width: 767px) 100vw, 38vw"
                className="object-contain object-center md:scale-110"
              />
            </motion.div>
          </div>

          <div className="h-10 md:h-6" />
        </div>

        <svg
          viewBox="0 0 100 12"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="relative -mt-px block h-16 w-full fill-burgundy md:h-24"
        >
          <path d="M0 0H100Q50 24 0 0Z" />
        </svg>

        <div className="absolute bottom-5 left-1/2 z-30 -translate-x-1/2 md:bottom-8">
          <motion.a
            href="#discover"
            initial={
              reduceMotion ? false : { opacity: 0 }
            }
            animate={{
              opacity: 1,
              y: reduceMotion ? 0 : [0, 6, 0],
            }}
            transition={{
              opacity: {
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.8,
              },
              y: {
                duration: 1.8,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              },
            }}
            className="flex flex-col items-center gap-2 whitespace-nowrap text-blush focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ivory"
          >
            <span className="text-[9px] font-semibold uppercase tracking-[0.25em] md:text-[10px]">
              Scroll to discover more
            </span>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="size-5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 4v15m-6-6 6 6 6-6" />
            </svg>
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}