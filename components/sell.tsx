"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Sell() {
  const [visible, setVisible] = useState(false);

  const mouseX = useSpring(useMotionValue(0), {
    stiffness: 120,
    damping: 30,
  });

  const mouseY = useSpring(useMotionValue(0), {
    stiffness: 120,
    damping: 30,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left + 20);
    mouseY.set(e.clientY - rect.top + 20);
  };

  return (
    <section
      id="sell"
      className="bg-bg px-6 py-16 md:py-20"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      <div className="relative mx-auto flex min-h-[400px] max-w-6xl flex-col items-center justify-center overflow-hidden rounded-md bg-gradient-to-br from-burgundy via-burgundy to-[#743044] px-6 py-20 text-center text-ivory md:min-h-[440px]">
        <motion.div
          className="pointer-events-none absolute left-0 top-[-50] z-20 hidden h-25 w-18 md:block"
          style={{
            x: mouseX,
            y: mouseY,
            opacity: visible ? 1 : 0,
          }}
          animate={{ rotate: visible ? -8 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <Image
            src="/images/cloth.png"
            alt=""
            fill
            sizes="90px"
            className="object-contain drop-shadow-xl"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs font-medium uppercase tracking-[0.2em] text-ivory/75"
        >
          Sell with Thrift in KTM
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 max-w-2xl font-serif text-4xl font-medium leading-tight md:text-5xl"
        >
          Have something to pass on?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 max-w-xl text-sm leading-6 text-ivory/85 md:text-base"
        >
          Have clothes, shoes or accessories you no longer wear?
          We'd love to help them find a new owner.
        </motion.p>

        <motion.a
          href="https://www.instagram.com/thrift_inktm"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="mt-8 inline-flex items-center justify-center rounded-md bg-ivory px-32 py-3 text-base font-semibold text-burgundy transition-colors hover:bg-blush"
        >
          Get in touch ↗
        </motion.a>
      </div>
    </section>
  );
}