import Image from "next/image";

export default function Hero() {
  return (
    <section id="top" className="relative mx-auto h-[clamp(520px,92vw,660px)] max-w-225">
      {/* Blue dress - top left */}
      <Image
        src="/images/hero-dress-blue.png"
        alt="Blue ruffled dress"
        width={300}
        height={450}
        priority
        className="anim-float absolute left-0 top-[2%] h-auto w-[26%] rotate-[-8deg] drop-shadow-xl"
      />

      {/* Title */}
      <h1 className="absolute left-[24%] top-[6%] font-display text-[clamp(40px,9vw,74px)] font-normal leading-[1.05]">
        <span className="anim-up block">Thrift</span>
        <span className="anim-up block pl-[12%] [animation-delay:.2s]">In</span>
        <span className="anim-up block [animation-delay:.4s]">KTM</span>
      </h1>

      {/* Magazine cutout */}
      <Image
        src="/images/hero-magazine.png"
        alt="Magazine cover"
        width={300}
        height={400}
        priority
        className="anim-float absolute left-[51%] top-[7%] h-auto w-[30%] rotate-[4deg] drop-shadow-2xl [animation-duration:5s]"
      />

      {/* Brush swirl (draws itself) */}
      <svg
        className="pointer-events-none absolute left-0 top-[25%] h-1/2 w-full"
        viewBox="0 0 900 330"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="anim-draw"
          d="M560 20 C700 90 620 190 470 190 C300 190 120 210 20 320"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>

      {/* Discover more for Less */}
      <h2 className="absolute left-[6%] top-1/2 font-display text-[clamp(38px,8.6vw,72px)] font-normal leading-[1.05]">
        <span className="anim-up block [animation-delay:.9s]">Discover</span>
        <span className="anim-up block [animation-delay:1.1s]">more</span>
        <span className="anim-up block text-ink/60 [animation-delay:1.3s]">for Less</span>
      </h2>

      {/* Red gown - bottom right */}
      <Image
        src="/images/hero-dress-red.png"
        alt="Red flowing gown"
        width={300}
        height={450}
        priority
        className="anim-float absolute bottom-[2%] right-[2%] h-auto w-[32%] rotate-6 drop-shadow-xl [animation-duration:7s] [animation-direction:reverse]"
      />
    </section>
  );
}