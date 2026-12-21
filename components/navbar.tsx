import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="relative z-20 bg-burgundy text-ivory">
      <nav className="mx-auto flex max-w-[1000px] items-center justify-between px-[18px] py-3.5">
        <Link href="/" aria-label="Thrift in KTM home">
          <Image
            src="/images/logo.png"
            alt="Thrift in KTM logo"
            width={40}
            height={40}
            className="h-[40px] w-[40px] rounded-full object-cover"
          />
        </Link>

        <div className="flex items-center gap-5 text-sm">
          <Link href="/shop" className="nav-link">Shop</Link>
          <Link href="/about" className="nav-link">About Us</Link>
          <Link
            href="/cart"
            aria-label="Bag"
            className="transition-transform duration-200 hover:-rotate-6 hover:scale-110"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="block"
            >
              <path d="M5 8h14l-1 12H6L5 8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
          </Link>
        </div>
      </nav>
    </header>
  );
}