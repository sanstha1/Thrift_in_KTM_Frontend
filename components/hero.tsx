"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const outfits = [
  { src: "/images/cloth.png", alt: "Blue floral dress", cls: "h-48 md:h-64" },
  { src: "/images/cloth3.png", alt: "Black shimmer gown", cls: "h-56 md:h-80" },
  { src: "/images/cloth2.png", alt: "Black top and skirt set", cls: "h-44 md:h-60" },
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
        </div>
      </div>
    </section>
  );
}