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

const INSTAGRAM_URL = "https://instagram.com/thrift_inktm";

const steps = [
  {
    tag: "Pick",
    title: "Browse the collection",
    description: "Scroll through and find the piece you want.",
    image: "/how/browse.webp",
    alt: "Browsing clothes in the shop",
  },
  {
    tag: "Send",
    title: "Message us on Instagram",
    description: "Take a screenshot of it and send it to our page.",
    image: "/how/message.webp",
    alt: "Sending a screenshot on Instagram",
  },
  {
    tag: "Wear",
    title: "Get it delivered",
    description:
      "Cash on delivery in Kathmandu, Bhaktapur and Lalitpur, or pick it up yourself. No cancellations or returns.",
    image: "/how/delivery.webp",
    alt: "Receiving a parcel at the door",
  },
];

const SNAKE =
  "M50 0 C50 8 90 14 90 25 C90 36 50 42 50 50 C50 58 10 64 10 75 C10 86 50 92 50 100";

const TAG_SHAPE = "[clip-path:polygon(50%_0,100%_22%,100%_100%,0_100%,0_22%)]";

function Slide({
  step,
  index,
  progress,
}: {
  step: (typeof steps)[number];
  index: number;
  progress: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const end = index / steps.length;

  const y = useTransform(progress, (value) => {
    if (index === 0) return "0%";
    if (reduceMotion) return value >= end ? "0%" : "100%";

    const amount = Math.min(1, Math.max(0, (value - (end - 0.14)) / 0.14));

    return `${(1 - amount) * 100}%`;
  });

  return (
    <motion.div style={{ y }} className="absolute inset-0 bg-blush">
      <Image
        src={step.image}
        alt={step.alt}
        fill
        sizes="(max-width: 767px) 100vw, 50vw"
        className="object-contain p-4 md:p-8"
      />
    </motion.div>
  );
}

export default function HowItWorks() {
  const area = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: area,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActive(
      Math.min(steps.length - 1, Math.floor(value * steps.length))
    );
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1 / 3, 2 / 3, 1],
    [
      "inset(-4px -8px 100% -8px)",
      "inset(-4px -8px 50% -8px)",
      "inset(-4px -8px 0% -8px)",
      "inset(-4px -8px 0% -8px)",
    ]
  );

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="bg-bg"
    >
      <div ref={area} className="relative h-[320vh]">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="flex h-full flex-col md:grid md:grid-cols-2">
            <div className="px-6 py-6 md:self-center md:justify-self-end md:pr-16 lg:w-full lg:max-w-lg">
              <h2
                id="how-it-works-heading"
                className="font-serif text-3xl font-bold text-ink md:text-5xl"
              >
                How it works
              </h2>

              <p className="mt-2 text-ink/80 md:mt-4">
                Found something you love? Here’s how to make it yours.
              </p>

              <div className="mt-6 flex gap-6 md:mt-14">
                <div
                  aria-hidden="true"
                  className="relative my-8 h-44 w-16 shrink-0 md:my-10 md:h-80"
                >
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="absolute inset-0 size-full overflow-visible text-burgundy/30"
                  >
                    <path
                      d={SNAKE}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeDasharray="6 6"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  <motion.svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    style={{ clipPath }}
                    className="absolute inset-0 size-full overflow-visible text-burgundy"
                  >
                    <path
                      d={SNAKE}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={4}
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </motion.svg>

                  {steps.map((step, index) => (
                    <span
                      key={step.tag}
                      className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        top: `${(index / (steps.length - 1)) * 100}%`,
                      }}
                    >
                      <span
                        className={`relative block h-14 w-12 transition-transform duration-300 md:h-20 md:w-16 ${
                          active === index ? "scale-110" : ""
                        }`}
                      >
                        <span
                          className={`absolute inset-0 transition-colors duration-300 ${TAG_SHAPE} ${
                            index <= active ? "bg-burgundy" : "bg-blush"
                          }`}
                        />
                        <span className="absolute left-1/2 top-2 size-2 -translate-x-1/2 rounded-full bg-bg md:top-3" />
                        <span
                          className={`absolute inset-x-0 bottom-2 text-center font-serif text-sm font-bold md:bottom-4 md:text-base ${
                            index <= active ? "text-ivory" : "text-burgundy"
                          }`}
                        >
                          {step.tag}
                        </span>
                      </span>
                    </span>
                  ))}
                </div>

                <ol className="grid flex-1 items-center">
                  {steps.map((step, index) => (
                    <li
                      key={step.title}
                      aria-current={active === index ? "step" : undefined}
                      className={`col-start-1 row-start-1 transition-all duration-500 motion-reduce:transition-none ${
                        active === index
                          ? "translate-y-0 opacity-100"
                          : "translate-y-4 opacity-0"
                      }`}
                    >
                      <h3 className="text-xl font-semibold text-ink md:text-3xl">
                        {step.title}
                      </h3>
                      <p className="mt-3 max-w-xs leading-relaxed text-ink/80">
                        {step.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden md:h-full">
              {steps.map((step, index) => (
                <Slide
                  key={step.image}
                  step={step}
                  index={index}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-12 text-center">
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full bg-burgundy px-8 py-4 font-semibold text-ivory transition-colors duration-300 hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
        >
          Message us on Instagram
        </a>
      </div>
    </section>
  );
}