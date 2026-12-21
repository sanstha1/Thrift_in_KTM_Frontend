import Image from "next/image";
import Link from "next/link";

const links = [
  { label: "Home", href: "/" },
  { label: "Why thrift", href: "/#why" },
  { label: "Meet the founder", href: "/#founder" },
  { label: "Sell with us", href: "/#sell" },
];

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/thrift_inktm",
    icon: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM17.5 6.5h.01",
  },
  {
    label: "Facebook",
    href: "",
    icon: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  },
];

export default function Footer() {
  return (
    <footer className="rounded-t-[2rem] bg-black pt-14 text-ivory">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-[2fr_1fr_2fr]">
        <div>
          <div className="flex items-center gap-4">
            <Image src="/images/logo.png" alt="" width={72} height={72} className="size-18 rounded-full" />
            <p className="font-serif text-xl font-bold">Thrift in KTM</p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ivory/70">
            Pre-loved fashion. Timeless finds. A more thoughtful way to shop.
          </p>
          <p className="mt-2 text-sm text-ivory/70">Kathmandu, Nepal</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-serif text-lg font-bold">Explore</h2>
          <ul className="mt-4 space-y-3 text-sm text-ivory/70">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="nav-link hover:text-ivory">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <label htmlFor="email" className="font-serif text-lg font-bold">
            Got any queries?
          </label>
          <p className="mt-4 text-sm text-ivory/70">Leave your email and we will get back to you.</p>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="mt-3 w-full rounded bg-ivory px-3 py-2 text-sm text-ink"
          />
          <div className="mt-5 flex gap-3">
            {socials
              .filter((social) => social.href)
              .map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="grid size-10 place-items-center rounded-full border border-ivory/30 transition-colors hover:border-burgundy hover:bg-burgundy"
                >
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="size-5 fill-none stroke-current"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
          </div>
        </div>
      </div>

      <Image
        src="/images/footer.png"
        alt=""
        width={1600}
        height={420}
        className="mx-auto mt-10 h-auto w-full max-w-5xl brightness-150"
      />

      <div className="border-t border-ivory/15 px-6 py-5 text-center text-xs text-ivory/60">
        © 2026 Thrift in KTM. All rights reserved.
      </div>
    </footer>
  );
}