import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Why from "@/components/why";
import Discover from "@/components/discover";
import Founder from "@/components/founder";
import Sell from "@/components/sell";
import Footer from "@/components/Footer/footer";
import HowItWorks from "@/components/howitworks";
import ShopByCategory from "@/components/shopbycategory";

export default function Home() {
  return (
    <main>
      <Navbar />

      <div className="sticky top-0">
        <Hero />
      </div>

      <div className="relative z-10 bg-bg">
        <ShopByCategory />
        <HowItWorks />
        <Discover />
        <Why />
        <Founder />
        <Sell />
        <Footer />
      </div>
    </main>
  );
}