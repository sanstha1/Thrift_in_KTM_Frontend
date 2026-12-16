"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const items = [
  { name: "Dress", size: "Free Size", price: 1000, image: "/images/black-gown.png" },
  { name: "Floral Dress", size: "Free Size", price: 900, image: "/images/blue-dress.png" },
  { name: "Two-piece Set", size: "Free Size", price: 800, image: "/images/black-set.png" },
];

export default function Discover() {
  const [index, setIndex] = useState(0);
  const [liked, setLiked] = useState<string[]>([]);
  const [dx, setDx] = useState(0);
  const start = useRef<number | null>(null);
  const item = items[index];
  const isLiked = liked.includes(item.name);

  const go = (step: number) => setIndex((i) => (i + step + items.length) % items.length);
  const end = () => {
    if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
    start.current = null;
    setDx(0);
  };
  const arrow = "p-2 text-2xl text-ivory hover:text-rose";

  return (
    <section className="bg-burgundy text-ivory">
      <div className="mx-auto grid max-w-250 items-center gap-10 px-6 py-16 md:grid-cols-2">
        <h2 className="font-serif text-4xl font-bold leading-snug md:text-5xl">
          Discover Your <span className="text-blush">Style</span>, Not a Bigger Price Tag.
        </h2>

        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-4">
            <button onClick={() => go(-1)} aria-label="Previous item" className={arrow}>◀</button>
            <div className="relative h-64 w-44">
              <div className="absolute inset-0 rotate-6 border border-blush bg-ivory" />
              <div className="absolute inset-0 rotate-3 border border-blush bg-ivory shadow" />
              <article
                onPointerDown={(e) => {
                  if ((e.target as HTMLElement).closest("button")) return;
                  start.current = e.clientX;
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => start.current !== null && setDx(e.clientX - start.current)}
                onPointerUp={end}
                onPointerCancel={end}
                style={{ transform: `translateX(${dx}px) rotate(${dx / 20}deg)` }}
                className="relative flex h-full cursor-grab touch-pan-y select-none flex-col border border-blush bg-ivory p-3 text-espresso active:cursor-grabbing"
              >
                <div className="text-right">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-xs">{item.size}</p>
                </div>
                <div className="relative flex-1">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="176px"
                    draggable={false}
                    className="object-contain object-left"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <p className="font-bold text-burgundy">Rs.{item.price}</p>
                  <button
                    onClick={() =>
                      setLiked((l) => (isLiked ? l.filter((n) => n !== item.name) : [...l, item.name]))
                    }
                    aria-label="Add to wishlist"
                    aria-pressed={isLiked}
                    className="text-xl text-burgundy"
                  >
                    {isLiked ? "♥" : "♡"}
                  </button>
                </div>
              </article>
            </div>
            <button onClick={() => go(1)} aria-label="Next item" className={arrow}>▶</button>
          </div>
          <p className="text-sm text-blush">Drag me →</p>
        </div>
      </div>
    </section>
  );
}