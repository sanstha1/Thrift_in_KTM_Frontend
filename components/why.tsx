export default function Why() {
  return (
    <section id="why" className="bg-bg px-6 py-16 md:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-14 md:grid-cols-[2fr_3fr] md:gap-20">
        <div className="relative mx-auto w-64 -rotate-3 pt-16 hover:anim-swing">
          <svg
            viewBox="0 0 100 120"
            aria-hidden="true"
            className="absolute left-1/2 top-0 z-10 h-28 w-24 -translate-x-1/2 fill-none stroke-ink/60"
          >
            <path d="M50 110C20 80 25 20 55 8C80 25 70 75 50 110" strokeWidth="1.5" />
          </svg>
          <div className="drop-shadow-xl">
            <div className="bg-burgundy px-8 pb-10 pt-24 text-center text-ivory [clip-path:polygon(50%_0,100%_18%,100%_100%,0_100%,0_18%)]">
              <span className="absolute left-1/2 top-10 size-5 -translate-x-1/2 rounded-full bg-bg" />
              <p className="font-serif text-3xl font-bold leading-snug">
                <span className="block">Good style.</span>
                <span className="block">Better choices.</span>
              </p>
              <p className="mt-6 border-t border-dashed border-ivory/50 pt-6 text-sm leading-relaxed">
                A second life for every piece.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center md:text-left">
          <h2 className="font-serif text-4xl font-bold text-ink md:text-5xl">Why Thrift in KTM?</h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            At Thrift in KTM, we believe great style shouldn’t come with a high price tag. That’s why
            we bring you carefully selected pre-loved clothing that combines affordability, quality,
            and individuality.
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink/80">
            Every piece is chosen to help you discover unique styles, express your personality, and
            give clothes a second chance.
          </p>
        </div>
      </div>
    </section>
  );
}