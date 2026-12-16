import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-burgundy text-ivory">
      <nav className="mx-auto flex max-w-250 items-center justify-between border-b border-ivory/40 px-4 py-4 md:px-8">
        <Link href="/">
          <Image
            src="/images/logo.png"
            alt="Thrift in KTM home"
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/shop" className="underline-offset-4 hover:underline">Shop</Link>
          <Link href="/about" className="underline-offset-4 hover:underline">About Us</Link>
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="grid h-8 w-8 place-items-center rounded-lg bg-ivory text-burgundy hover:bg-blush"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z" />
            </svg>
          </Link>
        </div>
      </nav>
    </header>
  );
}