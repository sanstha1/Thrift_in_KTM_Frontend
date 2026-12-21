"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const outfits = [
  {
    src: "/images/cloth.png",
    alt: "Blue floral dress",
    cls: "h-48 md:h-64",
    title: "Blue Floral Dress",
    text: "Light, breezy and made for sunny Kathmandu days. Pre-loved, in lovely condition.",
    price: "Rs.1000",
  },
  {
    src: "/images/cloth3.png",
    alt: "Black shimmer gown",
    cls: "h-56 md:h-80",
    title: "Black Shimmer Gown",
    text: "All the evening glamour without the evening price tag. Ready for your next occasion.",
    price: "Rs.1500",
  },
  {
    src: "/images/cloth2.png",
    alt: "Black top and skirt set",
    cls: "h-44 md:h-60",
    title: "Top and Skirt Set",
    text: "A matching set you can wear together or mix with the rest of your wardrobe.",
    price: "Rs.1200",
  },
];

export default function Hero() {
  const track = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = track.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const progress = -top / (height - window.innerHeight);
      if (window.scrollY < 40) setShown(0);
      else if (progress < 0.2) setShown(1);
      else if (progress < 0.5) setShown(2);
      else setShown(3);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section>
      <div className="overflow-hidden">
        <div className="animate-drop">
          <div className="bg-burgundy px-4 pb-6 pt-8 text-ivory">
            <h1 className="mx-auto w-fit text-4xl font-extrabold uppercase leading-tight tracking-tight sm:text-5xl md:text-6xl">
              <span className="block">
                <span className="text-blush">Thrift</span> <span className="text-[0.85em]">more.</span>
              </span>
              <span className="block pl-16 md:pl-40">
                <span className="text-[0.85em]">Spend</span> less.
              </span>
            </h1>
          </div>
          <svg
            viewBox="0 0 100 10"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="block h-12 w-full fill-burgundy md:h-20"
          >
            <path d="M0 0H100V2Q50 18 0 2Z" />
          </svg>
        </div>
      </div>

      <div ref={track} className="h-[220vh] motion-reduce:h-auto">
        <div className="sticky top-0 flex h-svh items-center justify-center px-4 motion-reduce:static motion-reduce:h-auto motion-reduce:pb-16">
          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-16">
            <div className="flex items-end justify-center">
              {outfits.map((o, i) => (
                <div
                  key={o.src}
                  className={`transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 ${
                    i < shown ? "translate-y-0 opacity-100" : "-translate-y-40 opacity-0"
                  }`}
                >
                  <Image
                    src={o.src}
                    alt={o.alt}
                    width={300}
                    height={500}
                    priority
                    className={`w-auto object-contain drop-shadow-md ${o.cls}`}
                  />
                </div>
              ))}
            </div>

            <div className="relative h-36 w-full max-w-xs md:h-52 md:w-72 motion-reduce:h-auto">
              {outfits.map((o, i) => (
                <div
                  key={o.title}
                  className={`absolute left-0 top-0 w-full transition-all duration-700 ease-out motion-reduce:static motion-reduce:mb-6 motion-reduce:translate-x-0 motion-reduce:opacity-100 ${
                    shown === i + 1
                      ? "translate-x-0 opacity-100"
                      : "pointer-events-none translate-x-10 opacity-0"
                  }`}
                >
                  <p className="text-xs font-semibold tracking-widest text-burgundy/70">
                    0{i + 1} / 0{outfits.length}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-burgundy md:text-3xl">
                    {o.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70 md:text-base">{o.text}</p>
                  <p className="mt-3 font-semibold text-burgundy">{o.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}