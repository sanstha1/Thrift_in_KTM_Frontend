import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Why from "@/components/why";
import Discover from "@/components/discover";
import Founder from "@/components/founder";
import Sell from "@/components/sell";
import Footer from "@/components/Footer/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Discover />
      <Why />
      <Founder />
      <Sell />
      <Footer />
    </main>
  );
}