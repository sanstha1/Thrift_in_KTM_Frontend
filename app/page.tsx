import Navbar from "@/components/navbar";
import Hero from "@/components/hero";

export default function Home() {
  return (
    <main>
      <div className="mx-auto max-w-[1000px] px-[18px]">
        <Navbar />
        <Hero />
        {/* Next steps: Featured, Why, Sell sections go here */}
      </div>
      {/* Footer goes here later */}
    </main>
  );
}