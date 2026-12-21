
"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const items = [
  { src: "/images/cloth.png", name: "Dress", size: "Free Size", price: "Rs.1000" },
  { src: "/images/cloth3.png", name: "Gown", size: "Free Size", price: "Rs.1500" },
  { src: "/images/cloth2.png", name: "Co-ord Set", size: "Free Size", price: "Rs.1200" },
];

function Triangle({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-ivory">
      <path d={dir === "left" ? "M16 4v16L5 12z" : "M8 4v16l11-8z"} />
    </svg>
  );
}

export default function Discover() {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<boolean[]>(items.map(() => false));
  const startX = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  const go = (d: number) => {
    setIndex((i) => (i + d + items.length) % items.length);
  };

  const toggle = (i: number) => {
    setLiked((l) => l.map((v, k) => (k === i ? !v : v)));
  };

  const reveal = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: "easeOut" as const,
      },
    },
  };

  return (
    <section className="relative overflow-hidden">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="rough">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.04"
            numOctaves="3"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" />
        </filter>
      </svg>

      <svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-8 w-full fill-burgundy md:h-14"
      >
        <path d="M0 10V4Q12.5 0 25 4T50 4T75 4T100 4V10Z" />
      </svg>

      <div className="-my-px bg-burgundy text-ivory">
        <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-8 md:grid-cols-2 md:py-14">

          <motion.h2
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            className="font-serif text-4xl font-bold leading-tight md:text-5xl"
          >
            <span className="block">Discover Your</span>
            <span className="block">
              <span className="bg-linear-to-r from-[#e8a0a0] to-ivory bg-clip-text text-5xl text-transparent md:text-6xl">
                Style
              </span>
              , Not a
            </span>
            <span className="block">Bigger Price Tag.</span>
          </motion.h2>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className="flex items-center gap-4">

              <motion.button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous product"
                whileHover={reduceMotion ? {} : { scale: 1.2, x: -3 }}
                whileTap={reduceMotion ? {} : { scale: 0.85 }}
                className="p-2"
              >
                <Triangle dir="left" />
              </motion.button>

              <div
                className="relative h-[340px] w-[240px] touch-pan-y select-none sm:w-[260px]"
                onPointerDown={(e) => {
                  startX.current = e.clientX;
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerUp={(e) => {
                  if (startX.current === null) return;

                  const delta = e.clientX - startX.current;

                  if (Math.abs(delta) > 40) {
                    go(delta < 0 ? 1 : -1);
                  }

                  startX.current = null;
                }}
                onPointerCancel={() => {
                  startX.current = null;
                }}
              >
                {items.map((item, i) => {
                  const depth = (i - index + items.length) % items.length;

                  return (
                    <motion.div
                      key={item.src}
                      initial={false}
                      animate={{
                        x: depth * 16,
                        y: depth * -8,
                        rotate: depth * 4,
                        scale: depth === 0 ? 1 : 1 - depth * 0.025,
                      }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 180,
                              damping: 20,
                              mass: 0.8,
                            }
                      }
                      style={{ zIndex: items.length - depth }}
                      className="absolute inset-0"
                    >
                      <div
                        className="absolute inset-1 bg-card shadow-lg"
                        style={{ filter: "url(#rough)" }}
                      />

                      <div
                        className={`relative flex h-full flex-col p-5 text-ink transition-opacity duration-300 ${
                          depth === 0 ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <div>
                          <p className="font-bold">{item.name}</p>
                          <p className="text-xs text-ink/50">{item.size}</p>
                        </div>

                        <div className="flex flex-1 items-center justify-center">
                          <motion.div
                            animate={
                              reduceMotion
                                ? {}
                                : {
                                    y: [0, -5, 0],
                                    rotate: [0, 1.5, 0],
                                  }
                            }
                            transition={{
                              duration: 4,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            whileHover={
                              reduceMotion
                                ? {}
                                : { scale: 1.08, rotate: -3 }
                            }
                          >
                            <Image
                              src={item.src}
                              alt={item.name}
                              width={200}
                              height={300}
                              className="h-44 w-auto object-contain drop-shadow-md"
                              draggable={false}
                            />
                          </motion.div>
                        </div>

                        <div className="flex items-end justify-between">
                          <p className="text-sm font-semibold text-burgundy">
                            {item.price}
                          </p>

                          <motion.button
                            type="button"
                            onClick={() => toggle(i)}
                            aria-label={
                              liked[i]
                                ? "Remove from wishlist"
                                : "Add to wishlist"
                            }
                            whileTap={reduceMotion ? {} : { scale: 0.7 }}
                            className="p-1"
                          >
                            <motion.svg
                              width="22"
                              height="22"
                              viewBox="0 0 24 24"
                              strokeWidth="2"
                              stroke="currentColor"
                              animate={{
                                scale: liked[i] ? [1, 1.35, 1] : 1,
                              }}
                              transition={{ duration: 0.3 }}
                              className={
                                liked[i]
                                  ? "fill-burgundy text-burgundy"
                                  : "fill-none"
                              }
                            >
                              <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" />
                            </motion.svg>
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <motion.button
                type="button"
                onClick={() => go(1)}
                aria-label="Next product"
                whileHover={reduceMotion ? {} : { scale: 1.2, x: 3 }}
                whileTap={reduceMotion ? {} : { scale: 0.85 }}
                className="p-2"
              >
                <Triangle dir="right" />
              </motion.button>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span className="text-xs text-ivory/70">
                0{index + 1}
              </span>

              <div className="h-px w-12 overflow-hidden bg-ivory/30">
                <motion.div
                  className="h-full bg-ivory"
                  animate={{
                    width: `${((index + 1) / items.length) * 100}%`,
                  }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              <span className="text-xs text-ivory/50">
                0{items.length}
              </span>
            </div>

            <motion.p
              animate={
                reduceMotion ? {} : { opacity: [0.5, 1, 0.5] }
              }
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mt-4 text-xs text-ivory/60"
            >
              Drag Me →
            </motion.p>
          </motion.div>
        </div>
      </div>

      <svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-8 w-full fill-burgundy md:h-14"
      >
        <path d="M0 0V6Q12.5 10 25 6T50 6T75 6T100 6V0Z" />
      </svg>
    </section>
  );
}
