import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="anim-drop flex items-center justify-between border-b border-line py-3.5">
      <Link href="/" className="flex items-center gap-2 font-serif font-bold text-maroon">
        <Image
          src="/images/logo.png"
          alt="Thrift in KTM logo"
          width={34}
          height={34}
          className="h-8.5 w-8.5 rounded-full object-cover"
        />
        Thrift in KTM
      </Link>

      <div className="flex items-center gap-5 text-sm">
        <Link href="/shop" className="nav-link">Shop</Link>
        <Link href="/about" className="nav-link">About Us</Link>
        <Link
          href="/cart"
          aria-label="Bag"
          className="rounded-lg bg-ink px-2 py-1.5 text-bg transition-transform duration-200 hover:rotate-[-6deg] hover:scale-110"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
               strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="block">
            <path d="M5 8h14l-1 12H6L5 8z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
        </Link>
      </div>
    </nav>
  );
}