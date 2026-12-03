import Image from "next/image"
import Link from "next/link"

export default function Header() {
    return(
        <header className="absolute left-1/2 top-5 z-20 w-[calc(100%-2rem)] max-w-6xl -translate-x-1/2 rounded-4xl border border-white/50 bg-white/30 shadow-lg shadow-rose-900/5 backdrop-blur-md">
            <div className="flex items-center justify-between px-6 py-3">
            <Link href="/" className="flex items-center">
                <Image
                    src="/images/logo.png"
                    alt="Thrift in KTM"
                    width={140}
                    height={48}
                    priority
                    className="h-12 w-auto rounded-4xl"                
                />
            </Link>

            <nav className="flex items-center gap-5">
                <Link 
                    href="login"
                    className="rounded-lg border border-[#61131d] px-5 py-2 text-sm font-medium text-white bg-[#61131d] transition duration-300 hover:border-white"
                >
                    Log in
                </Link>

                <Link
                    href="register"
                    className="border rounded-lg border-[#61131d] px-5 py-2 text-sm font-medium text-[#61131d] transition duration-300 hover:bg-[#61131d] hover:text-white"
                >
                    Sign up
                </Link>
            </nav>
            </div>
        </header>
    )
}