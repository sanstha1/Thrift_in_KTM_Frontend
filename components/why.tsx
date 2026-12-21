export default function Why() {
  return (
    <section className="relative flex flex-col items-center gap-8 py-12 md:flex-row md:py-20">
      <div
        aria-hidden="true"
        className="grid h-70 w-50 shrink-0 place-items-center self-start rounded-r-full bg-burgundy font-serif text-8xl font-bold text-ivory md:h-80 md:w-56"
      >
        !?
      </div>
      <div className="mx-auto max-w-md space-y-4 px-4 text-center">
        <h2 className="font-serif text-2xl font-bold">Why Thrift In KTM?</h2>
        <p className="text-brown">
          At Thrift in KTM, we believe great style shouldn’t come with a high price tag. That’s why we
          bring you carefully selected pre-loved clothing that combines affordability, quality, and individuality.
        </p>
        <p className="text-brown">
          Every piece is chosen to help you discover unique styles, express your personality, and give
          clothes a second chance.
        </p>
        <p className="pt-2 text-xs text-brown">Good Style. Better Choices. A Second Life for Every Piece.</p>
      </div>
    </section>
  );
}