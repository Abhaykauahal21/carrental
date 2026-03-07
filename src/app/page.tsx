import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PremiumRental from "@/components/PremiumRental";
import Categories from "@/components/Categories";
import LocationSection from "@/components/LocationSection";
import FeaturedCars from "@/components/FeaturedCars";
import BlogBrand from "@/components/BlogBrand";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <PremiumRental />
      <Categories />

      <FeaturedCars />
      <BlogBrand />
      <Footer />
    </main>
  );
}
