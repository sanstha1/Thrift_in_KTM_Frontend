"use client";

import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, useState } from "react";

const steps = [
  {
    title: "Browse the collection",
    description: "Scroll through and find the piece you want.",
    image: "/how/browse.webp",
    alt: "Browsing clothes in the shop",
  },
  {
    title: "Message us on Instagram",
    description: "Take a screenshot of it and send it to our page.",
    image: "/how/message.webp",
    alt: "Sending a screenshot on Instagram",
  },
  {
    title: "Get it delivered",
    description:
      "Cash on delivery in Kathmandu, Bhaktapur and Lalitpur, or pick it up yourself. No cancellations or returns.",
    image: "/how/delivery.webp",
    alt: "Receiving a parcel at the door",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Slide({
  step,
  index,
  active,
  progress,
}: {
  step: (typeof steps)[number];
  index: number;
  active: number;
  progress: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const end = index / steps.length;

  const y = useTransform(progress, (value) => {
    if (index === 0) return "0%";

    if (reduceMotion) {
      return value >= end ? "0%" : "100%";
    }

    const amount = Math.min(
      1,
      Math.max(0, (value - (end - 0.12)) / 0.12)
    );

    return `${(1 - amount) * 100}%`;
  });

  return (
    <motion.div
      style={{ y, zIndex: index }}
      aria-hidden={active !== index}
      className="absolute inset-0 flex items-center justify-center bg-bg"
    >
      <div className="relative h-full w-full md:h-full md:w-full">
        <Image
          src={step.image}
          alt={step.alt}
          fill
          loading="eager"
          sizes="(max-width: 767px) 100vw, 50vw"
          className="object-contain"
        />
      </div>
    </motion.div>
  );
}

export default function HowItWorks() {
  const area = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: area,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(
      steps.length - 1,
      Math.max(0, Math.floor(value * steps.length))
    );

    setActive(next);
  });

  const lineProgress = useTransform(
    scrollYProgress,
    [0, 1 / 3, 2 / 3, 1],
    [0, 0.5, 1, 1]
  );

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-bg"
    >
      <div
        ref={area}
        className="relative h-[400svh] motion-reduce:h-[300svh]"
      >
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="mx-auto flex h-full max-w-[1440px] flex-col md:grid md:grid-cols-2">
            <div className="flex shrink-0 flex-col px-6 pb-6 pt-8 md:h-full md:justify-center md:px-12 md:py-10 lg:px-16 xl:pl-24">
              <div>
                <h2
                  id="how-it-works-heading"
                  className="font-serif text-3xl font-bold leading-tight tracking-tight text-ink md:text-5xl lg:text-6xl"
                >
                  How it works
                </h2>

                <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-ink/75 md:mt-6 md:text-base lg:text-lg">
                  Found something you love? Here’s how to make it yours.
                </p>
              </div>

              <div className="relative mt-8 md:mt-[clamp(2.5rem,7vh,5rem)]">
                <ol className="relative flex flex-col gap-5 md:gap-[clamp(2rem,5.5vh,4.5rem)]">
                  {steps.map((step, index) => {
                    const isActive = active === index;
                    const isComplete = active > index;
                    const isLast = index === steps.length - 1;

                    return (
                      <li
                        key={step.title}
                        aria-current={
                          isActive ? "step" : undefined
                        }
                        className="relative flex items-start gap-4 md:gap-6"
                      >
                        {!isLast && (
                          <div
                            aria-hidden="true"
                            className="absolute bottom-[-1.25rem] left-[17px] top-[18px] w-px bg-line md:bottom-[calc(-1*clamp(2rem,5.5vh,4.5rem))] md:left-[23px] md:top-6"
                          >
                            <motion.div
                              initial={false}
                              animate={{
                                scaleY: isComplete ? 1 : 0,
                              }}
                              transition={{
                                duration: reduceMotion ? 0 : 0.5,
                                ease,
                              }}
                              className="absolute inset-0 origin-top bg-burgundy"
                            />
                          </div>
                        )}

                        <motion.span
                          initial={false}
                          animate={{
                            scale:
                              isActive && !reduceMotion
                                ? 1.06
                                : 1,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.3,
                            ease,
                          }}
                          className={`relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border font-sans text-xs font-semibold tabular-nums transition-colors duration-300 md:size-12 md:text-sm ${
                            isActive
                              ? "border-burgundy bg-burgundy text-ivory"
                              : isComplete
                                ? "border-burgundy bg-bg text-burgundy"
                                : "border-line bg-bg text-ink/60"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </motion.span>

                        <div className="min-w-0 flex-1 pt-1.5 md:pt-2.5">
                          <h3
                            className={`font-sans text-lg font-semibold leading-tight tracking-[-0.025em] transition-colors duration-300 md:text-xl lg:text-2xl ${
                              isActive
                                ? "text-burgundy"
                                : "text-ink/65"
                            }`}
                          >
                            {step.title}
                          </h3>

                          <motion.div
                            initial={false}
                            animate={{
                              height: isActive ? "auto" : 0,
                              opacity: isActive ? 1 : 0,
                            }}
                            transition={{
                              duration: reduceMotion ? 0 : 0.35,
                              ease,
                            }}
                            aria-hidden={!isActive}
                            className="overflow-hidden"
                          >
                            <p className="max-w-md pb-2 pt-3 font-sans text-sm font-normal leading-relaxed text-ink/75 md:pb-4 md:pt-4 md:text-base">
                              {step.description}
                            </p>
                          </motion.div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden bg-bg md:h-full">
              {steps.map((step, index) => (
                <Slide
                  key={step.image}
                  step={step}
                  index={index}
                  active={active}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}