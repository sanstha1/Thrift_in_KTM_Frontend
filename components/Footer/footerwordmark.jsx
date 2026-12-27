
"use client";

import { useRef } from "react";

export default function FooterWordmark() {
  const wordmarkRef = useRef(null);

  const handlePointerMove = (event) => {
    const letters = wordmarkRef.current?.querySelectorAll(".wordmark-letter");
    if (!letters) return;

    const radius = 110;

    letters.forEach((letter, index) => {
      const rect = letter.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const diffX = centerX - event.clientX;
      const diffY = centerY - event.clientY;
      const distance = Math.sqrt(diffX * diffX + diffY * diffY);

      if (distance < radius) {
        const intensity = 1 - distance / radius;
        const angle =
          distance === 0 ? index * 1.5 : Math.atan2(diffY, diffX);

        const moveX = Math.cos(angle) * intensity * 28;
        const moveY = Math.sin(angle) * intensity * 28;

        letter.style.setProperty("--move-x", `${moveX}px`);
        letter.style.setProperty("--move-y", `${moveY}px`);
        letter.classList.add("is-breaking");
      } else {
        letter.classList.remove("is-breaking");
      }
    });
  };

  const handlePointerLeave = () => {
    const letters = wordmarkRef.current?.querySelectorAll(".wordmark-letter");

    letters?.forEach((letter) => {
      letter.classList.remove("is-breaking");
    });
  };

  return (
    <div
      ref={wordmarkRef}
      className="footer-wordmark"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {Array.from("Thrift in KTM").map((char, index) =>
        char === " " ? (
          <span key={index} className="wordmark-space">
            {"\u00A0"}
          </span>
        ) : (
          <span key={index} className="wordmark-letter">
            <span className="wordmark-base">{char}</span>
            <span className="wordmark-block block-one" aria-hidden="true">{char}</span>
            <span className="wordmark-block block-two" aria-hidden="true">{char}</span>
            <span className="wordmark-block block-three" aria-hidden="true">{char}</span>
            <span className="wordmark-block block-four" aria-hidden="true">{char}</span>
          </span>
        )
      )}
    </div>
  );
}
