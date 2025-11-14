import Header from "../components/Header";
import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import ChooseUs from "../components/ChooseUs";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      <Header />
      <Hero />
      <ProductGrid />
      <ChooseUs />
      <Footer />
    </div>
  );
}
