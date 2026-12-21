
"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const outfits = [
  {
    src: "/images/cloth.png",
    alt: "Blue floral dress",
    cls: "h-44 md:h-72",
    title: "Blue Floral Dress",
    text: "Light, breezy and made for sunny Kathmandu days. Pre-loved, in lovely condition.",
    price: "Rs.1000",
  },
  {
    src: "/images/cloth3.png",
    alt: "Black shimmer gown",
    cls: "h-52 md:h-80",
    title: "Black Shimmer Gown",
    text: "All the evening glamour without the evening price tag. Ready for your next occasion.",
    price: "Rs.1500",
  },
  {
    src: "/images/cloth2.png",
    alt: "Black top and skirt set",
    cls: "h-40 md:h-64",
    title: "Top and Skirt Set",
    text: "A matching set you can wear together or mix with the rest of your wardrobe.",
    price: "Rs.1200",
  },
];

export default function Hero() {
  const track = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(1);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setShown(3);
      return;
    }

    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const el = track.current;
        if (!el) return;

        const { top, height } = el.getBoundingClientRect();
        const pinned = el.firstElementChild?.clientHeight ?? 0;
        const scrollable = height - pinned;

        if (scrollable <= 0) return;

        const progress = Math.min(1, Math.max(0, -top / scrollable));

        const nextShown =
          progress < 0.28 ? 1 : progress < 0.64 ? 2 : 3;

        setShown((current) =>
          current === nextShown ? current : nextShown
        );
      });
    };

    update();

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reduceMotion]);

  const activeOutfit = outfits[shown - 1];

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
              <p className="text-center text-sm leading-relaxed text-ivory/80 md:text-base">
              </p>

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

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-ivory/20 pt-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ivory/70 sm:gap-x-8 md:text-[10px]">

              </div>

              <motion.a
                href="#clothing-showcase"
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

      <div
        id="clothing-showcase"
        ref={track}
        className="h-[calc(min(36rem,100svh)+80vh)] motion-reduce:h-auto"
      >
        <div className="sticky top-0 flex h-[min(36rem,100svh)] items-center justify-center px-4 motion-reduce:static motion-reduce:h-auto motion-reduce:pb-16">
          <div className="flex w-full flex-col items-center justify-center gap-5 md:flex-row md:gap-16">
            <div className="relative w-full max-w-md pb-4 md:w-[34rem] md:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-x-6 bottom-0 top-8 rounded-t-full bg-blush/60"
              />

              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-1 h-1.5 rounded-full bg-burgundy"
              />

              <div className="relative flex items-start">
                {outfits.map((outfit, i) => {
                  const visible = i < shown;

                  return (
                    <div
                      key={outfit.src}
                      className="flex w-1/3 flex-col items-center"
                    >
                      <motion.div
                        initial={false}
                        animate={{
                          y: visible ? 0 : -100,
                          opacity: visible ? 1 : 0,
                        }}
                        transition={{
                          duration: 0.8,
                          ease: [0.22, 1, 0.36, 1],
                          delay: visible ? i * 0.12 : 0,
                        }}
                        className={`flex w-full flex-col items-center ${
                          visible ? "anim-sway" : ""
                        }`}
                      >
                        <svg
                          viewBox="0 0 100 44"
                          aria-hidden="true"
                          className="h-11 w-24 fill-none stroke-burgundy"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M43 9C43 0 57 0 56 9C55 15 50 14 50 22L14 42H86L50 22" />
                        </svg>

                        <Image
                          src={outfit.src}
                          alt={outfit.alt}
                          width={300}
                          height={500}
                          priority
                          className={`w-full object-contain object-top drop-shadow-md ${outfit.cls}`}
                        />
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="w-full max-w-xs md:w-72 md:max-w-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={shown}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, x: 25, y: 8 }
                  }
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, x: -15 }
                  }
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  aria-live="polite"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold tracking-[0.2em] text-burgundy/70">
                      0{shown} / 0{outfits.length}
                    </p>

                    <p className="text-[10px] uppercase tracking-widest text-ink/40">
                      Curated finds
                    </p>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl font-bold text-burgundy md:text-3xl">
                    {activeOutfit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink/70 md:text-base">
                    {activeOutfit.text}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <p className="font-semibold text-burgundy">
                      {activeOutfit.price}
                    </p>

                    <div className="flex items-center gap-1.5">
                      {outfits.map((outfit, i) => (
                        <span
                          key={outfit.title}
                          className={`h-1.5 rounded-full transition-all duration-500 ${
                            shown === i + 1
                              ? "w-6 bg-burgundy"
                              : "w-1.5 bg-burgundy/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
