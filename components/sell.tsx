
"use client";

import Image from "next/image";
import { useState } from "react";

export default function Sell() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
    rotate: 0,
  });
  const [visible, setVisible] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      rotate: (e.clientX - rect.left - rect.width / 2) / 18,
    });
  };

  return (
    <section
      id="sell"
      className="relative bg-bg px-6 py-36"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {/* Cursor-following cloth */}
      <div
        className={`pointer-events-none absolute left-0 top-0 z-20 hidden md:block ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) rotate(${position.rotate}deg)`,
          transition: "opacity 200ms ease",
        }}
      >
        <Image
          src="/images/cloth.png"
          alt=""
          width={120}
          height={120}
          className="h-24 w-24 object-contain drop-shadow-xl"
        />
      </div>

      <div className="mx-auto flex min-h-[300px] max-w-6xl flex-col items-start justify-between gap-10 rounded-lg bg-blush p-10 outline outline-1 -outline-offset-12 outline-burgundy/30 md:flex-row md:items-center md:p-16">

        <div className="max-w-lg">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-burgundy">
            Thrift in KTM
          </p>

          <h2 className="font-serif text-3xl font-extrabold uppercase leading-tight text-ink md:text-4xl">
            Got clothes to pass on?
            <br />
            Sell with us.
          </h2>

          <div className="mt-4 h-px w-14 bg-burgundy/50" />

          <p className="mt-5 text-base leading-relaxed text-ink/70">
            Have pre-loved clothes, shoes or accessories in good condition?
            We'd love to hear from you. Connect with Thrift in KTM and let
            your pieces find their next owner.
          </p>
        </div>

        <a
          href="https://www.instagram.com/thrift_inktm"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded bg-burgundy px-10 py-5 text-base font-semibold text-ivory transition-all hover:-translate-y-1 hover:opacity-90"
        >
          Get in touch with us ↗
        </a>

      </div>
    </section>
  );
}
