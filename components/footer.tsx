import Image from "next/image";

const facebook = "";
const instagram = "https://www.instagram.com/thrift_inktm";

export default function Footer() {
  return (
    <footer className="rounded-t-[2rem] bg-black pt-8 text-ivory">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 md:flex-row md:justify-between">
        <div className="flex items-center gap-4 self-start">
          <Image src="/images/logo.png" alt="Thrift in KTM" width={72} height={72} className="size-18 rounded-full" />
          <p className="text-sm leading-relaxed">
            <span className="block">Pre-loved fashion. Timeless finds.</span>
            <span className="block">A more thoughtful way to shop.</span>
          </p>
        </div>

        <div className="w-full max-w-xs">
          <label htmlFor="email" className="text-sm font-semibold">
            Got any queries? We will get back to you.
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="mt-2 w-full rounded bg-ivory px-3 py-2 text-sm text-ink"
          />
          <div className="mt-4 flex gap-3">
            {facebook && (
              <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
                  <path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12z" />
                </svg>
              </a>
            )}
            <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="6" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="17.5" cy="6.5" r="0.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <Image
        src="/images/footer.png"
        alt=""
        width={1600}
        height={420}
        className="mx-auto mt-4 h-auto w-full max-w-5xl"
      />
    </footer>
  );
}