import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "Why thrift", href: "/#why" },
  { label: "Meet the founder", href: "/#founder" },
  { label: "Sell with us", href: "/#sell" },
];

export default function Footer() {
  return (
    <footer className="bg-[#342126] text-ivory">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr] md:gap-16">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Thrift in KTM"
                width={80}
                height={80}
                className="size-20 rounded-full object-cover"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-ivory/70">
              Pre-loved fashion, carefully chosen. Discover unique pieces and
              give clothes a second life.
            </p>

            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-ivory/50">
              Kathmandu, Nepal
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory/50">
              Explore
            </h2>

            <ul className="mt-6 space-y-4 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory/50">
              Stay connected
            </h2>

            <p className="mt-6 max-w-xs text-sm leading-7 text-ivory/70">
              Have a question or something to sell? We'd love to hear from you.
            </p>

            <a
              href="https://www.instagram.com/thrift_inktm"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 border-b border-ivory/50 pb-2 text-sm font-medium transition-colors hover:border-ivory hover:text-white"
            >
              Follow us on Instagram
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="mt-16 overflow-hidden border-t border-ivory/15 pt-8">
          <p className="whitespace-nowrap text-center font-serif text-[clamp(3.5rem,12vw,10rem)] font-bold uppercase leading-none tracking-[-0.07em] text-ivory/[0.12]">
            Thrift in KTM
          </p>
        </div>

        <div className="mt-8 flex justify-center border-t border-ivory/15 pt-6 text-center text-xs text-ivory/50">
          <p>© 2026 Thrift in KTM. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}