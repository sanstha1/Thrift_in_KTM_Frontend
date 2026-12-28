"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const categories = [
  {
    name: "Tops and trousers",
    slug: "tops",
    image: "/categories/tops.webp",
  },
  {
    name: "Dresses",
    slug: "dresses",
    image: "/categories/dresses.webp",
  },
  {
    name: "Sari",
    slug: "sarees",
    image: "/categories/sarees.webp",
  },
  {
    name: "Bags and heels",
    slug: "bags",
    image: "/categories/bagsheels.webp",
  },
];

type Category = (typeof categories)[number];
type Direction = "left" | "right" | "diagonal";

const spring = {
  stiffness: 150,
  damping: 26,
  mass: 0.8,
};

const listVariants: Variants = {
  hidden: {},
  visible: (reduceMotion: boolean) => ({
    transition: reduceMotion
      ? { duration: 0 }
      : { delayChildren: 0.1, staggerChildren: 0.18 },
  }),
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: -24, rotate: 8 },
  visible: (reduceMotion: boolean) => ({
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: reduceMotion
      ? { duration: 0 }
      : {
          type: "spring",
          stiffness: 140,
          damping: 11,
          opacity: { duration: 0.25 },
        },
  }),
};

function Arrow({
  direction = "right",
}: {
  direction?: Direction;
}) {
  const paths: Record<Direction, string> = {
    left: "M19 12H5M12 5l-7 7 7 7",
    right: "M5 12h14M12 5l7 7-7 7",
    diagonal: "M6 18 18 6M6 6h12v12",
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      <path d={paths[direction]} />
    </svg>
  );
}

function CategoryCard({
  category,
  index,
  active,
  position,
}: {
  category: Category;
  index: number;
  active: boolean;
  position: number;
}) {
  const reduceMotion = useReducedMotion();

  const distance = useSpring(position, spring);

  useEffect(() => {
    distance.set(position);
  }, [distance, position]);

  const rotateY = useTransform(
    distance,
    [-2, -1, 0, 1, 2],
    [38, 27, 0, -27, -38]
  );

  const scale = useTransform(
    distance,
    [-2, -1, 0, 1, 2],
    [0.82, 0.91, 1, 0.91, 0.82]
  );

  const translateZ = useTransform(
    distance,
    [-2, -1, 0, 1, 2],
    [-100, -45, 0, -45, -100]
  );

  const opacity = useTransform(
    distance,
    [-2, -1, 0, 1, 2],
    [0.65, 0.85, 1, 0.85, 0.65]
  );

  const imageX = useTransform(
    distance,
    [-2, 0, 2],
    ["6%", "0%", "-6%"]
  );

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const hoverRotateX = useSpring(pointerY, spring);
  const hoverRotateY = useSpring(pointerX, spring);

  return (
    <motion.li
      variants={itemVariants}
      custom={reduceMotion}
      className="relative w-[72vw] max-w-85 shrink-0 snap-center sm:w-[44vw] md:w-[32vw]"
      style={{ perspective: 1200, transformOrigin: "50% 0%" }}
    >
      <motion.div
        style={{
          rotateY: reduceMotion ? 0 : rotateY,
          scale: reduceMotion ? 1 : scale,
          z: reduceMotion ? 0 : translateZ,
          opacity: reduceMotion ? 1 : opacity,
          transformStyle: "preserve-3d",
        }}
        className="relative"
      >
        <Link
          href={`/shop?category=${category.slug}`}
          aria-label={`Shop ${category.name}`}
          onPointerMove={(event) => {
            if (
              reduceMotion ||
              !active ||
              event.pointerType !== "mouse"
            ) {
              return;
            }

            const bounds =
              event.currentTarget.getBoundingClientRect();

            const x =
              (event.clientX - bounds.left) / bounds.width - 0.5;

            const y =
              (event.clientY - bounds.top) / bounds.height - 0.5;

            pointerX.set(x * 10);
            pointerY.set(y * -10);
          }}
          onPointerLeave={() => {
            pointerX.set(0);
            pointerY.set(0);
          }}
          className="group block outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-burgundy"
        >
          <motion.div
            style={{
              rotateX: reduceMotion ? 0 : hoverRotateX,
              rotateY: reduceMotion ? 0 : hoverRotateY,
              transformStyle: "preserve-3d",
            }}
          >
            <div
              className={`relative aspect-[4/5] overflow-hidden bg-ink/5 transition-shadow duration-500 ${
                active
                  ? "shadow-[0_24px_45px_-18px_rgba(0,0,0,0.25)]"
                  : "shadow-[0_12px_30px_-16px_rgba(0,0,0,0.16)]"
              }`}
            >
              <motion.div
                style={{
                  x: reduceMotion ? 0 : imageX,
                }}
                className="absolute -inset-[8%]"
              >
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="(max-width: 639px) 85vw, (max-width: 767px) 52vw, 400px"
                  className="object-cover"
                  draggable={false}
                />
              </motion.div>

              <span className="absolute left-4 top-4 bg-bg px-3 py-1.5 text-xs tabular-nums text-ink md:left-5 md:top-5">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <motion.div
              style={{
                z: reduceMotion ? 0 : 20,
              }}
              className="mt-5 flex w-full justify-center md:mt-6"
            >
              <h3 className="w-full text-center font-sans text-lg font-semibold text-ink transition-colors duration-300 group-hover:text-burgundy md:text-2xl">
                {category.name}
              </h3>
            </motion.div>
          </motion.div>
        </Link>
      </motion.div>
    </motion.li>
  );
}

export default function ShopByCategory() {
  const track = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(0);

  const scrollToCategory = useCallback(
    (index: number, smooth = true) => {
      const element = track.current;

      if (!element) return;

      const next = Math.max(
        0,
        Math.min(categories.length - 1, index)
      );

      const card = element.children[next] as HTMLElement;

      if (!card) return;

      const left =
        card.offsetLeft -
        (element.clientWidth - card.offsetWidth) / 2;

      element.scrollTo({
        left,
        behavior:
          smooth && !reduceMotion ? "smooth" : "instant",
      });
    },
    [reduceMotion]
  );

  useEffect(() => {
    const element = track.current;

    if (!element) return;

    let frame = 0;

    function updatePosition() {
      if (!element) return;

      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const first = element.children[0] as HTMLElement;
        const second = element.children[1] as HTMLElement;

        if (!first || !second) return;

        const step = second.offsetLeft - first.offsetLeft;

        if (step <= 0) return;

        const center =
          element.scrollLeft + element.clientWidth / 2;

        const firstCenter =
          first.offsetLeft + first.offsetWidth / 2;

        const nextPosition = Math.max(
          0,
          Math.min(
            categories.length - 1,
            (center - firstCenter) / step
          )
        );

        setPosition(nextPosition);
        setActiveIndex(Math.round(nextPosition));
      });
    }

    const observer = new ResizeObserver(updatePosition);

    observer.observe(element);

    element.addEventListener("scroll", updatePosition, {
      passive: true,
    });

    updatePosition();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      element.removeEventListener("scroll", updatePosition);
    };
  }, []);

  const progress =
    categories.length > 1
      ? position / (categories.length - 1)
      : 0;

  const buttonClass =
    "grid size-11 place-items-center rounded-full border border-ink/25 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ivory disabled:pointer-events-none disabled:opacity-25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy md:size-12";

  return (
    <section
      id="categories"
      aria-labelledby="category-heading"
      className="overflow-hidden bg-bg py-16 md:py-24"
    >
      <div className="mx-auto flex max-w-5xl items-end justify-between gap-4 px-6">
        <h2
          id="category-heading"
          className="font-serif text-4xl font-bold leading-tight text-ink md:text-5xl"
        >
          Shop by category
        </h2>

        <Link
          href="/shop"
          className="group hidden shrink-0 items-center gap-2 border-b border-ink/30 pb-1 text-sm text-ink transition-colors hover:border-burgundy hover:text-burgundy sm:flex"
        >
          View all
        </Link>
      </div>

      <motion.ul
        ref={track}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.6 }}
        variants={listVariants}
        custom={reduceMotion}
        aria-label="Shop categories"
        className="relative mt-4 flex snap-x snap-mandatory items-center gap-1 overflow-x-auto overscroll-x-contain px-[calc((100%-min(72vw,340px))/2)] pb-12 pt-10 [scrollbar-width:none] sm:px-[calc((100%-min(44vw,340px))/2)] md:gap-4 md:px-[calc((100%-min(32vw,340px))/2)] md:pb-16 md:pt-14 [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category, index) => (
          <CategoryCard
            key={category.slug}
            category={category}
            index={index}
            active={activeIndex === index}
            position={index - position}
          />
        ))}
      </motion.ul>

      <div className="mx-auto max-w-5xl px-6">
        <div className="flex items-center justify-between gap-5 md:gap-12">
          <div
            aria-hidden="true"
            className="relative h-px flex-1 bg-ink/15"
          >
            <motion.div
              className="absolute inset-y-0 left-0 bg-burgundy"
              style={{
                width: `${100 / categories.length}%`,
              }}
              animate={{
                left: `${
                  progress *
                  (100 - 100 / categories.length)
                }%`,
              }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.15,
                      ease: "easeOut",
                    }
              }
            />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Previous category"
              disabled={activeIndex === 0}
              onClick={() =>
                scrollToCategory(activeIndex - 1)
              }
              className={buttonClass}
            >
              <Arrow direction="left" />
            </button>

            <button
              type="button"
              aria-label="Next category"
              disabled={
                activeIndex === categories.length - 1
              }
              onClick={() =>
                scrollToCategory(activeIndex + 1)
              }
              className={buttonClass}
            >
              <Arrow direction="right" />
            </button>
          </div>
        </div>

        <Link
          href="/shop"
          className="mt-8 flex w-fit items-center gap-2 border-b border-ink/30 pb-1 text-sm text-ink transition-colors hover:border-burgundy hover:text-burgundy sm:hidden"
        >
          View all categories
          <Arrow direction="diagonal" />
        </Link>
      </div>
    </section>
  );
}