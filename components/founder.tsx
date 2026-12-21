import Image from "next/image";

export default function Founder() {
  return (
    <section id="founder" className="bg-burgundy px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-card shadow-2xl md:grid-cols-[2fr_3fr]">
        <div className="flex flex-col justify-center gap-6 p-8 md:p-10">
          <h2 className="font-serif text-5xl font-extrabold uppercase leading-none text-ink lg:text-6xl">
            <span className="block">Meet</span>
            <span className="block">the</span>
            <span className="block">Founder</span>
          </h2>

          <div>
            <h3 className="font-serif text-2xl font-bold text-burgundy">Pabina Shrestha</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              Thrift in KTM started with my own wardrobe, full of good clothes I had barely worn.
              I knew someone else in Kathmandu would love them. Today, I want to help you find
              pieces that feel like you, at fair prices, while giving every item a second life.
            </p>
            <blockquote className="mt-6 text-burgundy">
              <p lang="ne" className="text-xl font-semibold">“पुरानो लुगा, नयाँ कथा।”</p>
            </blockquote>
          </div>
        </div>

        <div className="relative min-h-[28rem] overflow-hidden md:min-h-[36rem]">
          <Image
            src="/images/founder.jpeg"
            alt="Pabina Shrestha, founder of Thrift in KTM"
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}