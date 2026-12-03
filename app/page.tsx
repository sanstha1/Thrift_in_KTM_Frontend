import Image from "next/image";
import Header from "@/components/header";

export default function LandingPage(){
  return(
    <main className="fixed min-h-screen w-full overflow-hidden bg-[#fbf6ee]">
      <Header/>

      <section className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-6 pb-16 pt-32 md:grid-cols-2">
        <div>
          <div className="mb-5 inline-flex -rotate-2 items-center gap-3 rounded-md border border-dashed border-[#61131d]/50 bg-[#fffaf3] py-1.5 pl-3 pr-5 shadow-sm">
            <span className="h-3 w-3 rounded-full border border-[#61131d]/50 bg-[#fbf6ee]"></span>
            <span className="font-serif text-sm tracking-wide text-[#61131d]">
              Kathmandu based
            </span>
          </div>

          <h1 className="text-4xl font-serif font-bold text-[#61131d] md:text-5xl leading-tight">
            THRIFT IN KTM
          </h1>

          <p className="text-xl mt-5 italic text-stone-700">
            Pre-loved. Re-loved. Re-worn
          </p>
          <p className="mt-2 text-stone-500 font-serif">Unique finds, timeless style</p>
          
        </div>

        <div className="relative mx-auto aspect-4/5 w-full max-w-md overflow-hidden rounded-3xl ring-1 ring-rose-100 ">
          <Image 
            src="/images/clothes.png"      
            alt="clothes on rack"  
            fill
            priority  
            className="object-cover"
          />
        </div>

      </section>
    </main>
  )
}