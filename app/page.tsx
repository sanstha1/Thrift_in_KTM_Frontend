import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Why from "@/components/why";
import Discover from "@/components/discover";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Why />
      <Discover />
    </main>
  );
}