export default function Sell() {
  return (
    <section id="sell" className="bg-bg px-6 pb-45 pt-45">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-8 rounded-lg bg-blush p-8 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="max-w-md">
          <h2 className="font-serif text-2xl font-extrabold uppercase leading-none text-ink md:text-3xl">
            Got clothes to pass on? Sell with us.
          </h2>
          <p className="mt-4 leading-relaxed text-ink/70">
            Have pre-loved clothes, shoes or accessories in good condition? Connect with Thrift in
            KTM and let your pieces find their next owner.
          </p>
        </div>
        <a
          href="https://www.instagram.com/thrift_inktm"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded bg-burgundy px-13 py-3 font-semibold text-ivory transition-opacity hover:opacity-90"
        >
          Get in touch with us
        </a>
      </div>
    </section>
  );
}