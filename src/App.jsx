import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Logos from "./components/Logos";
import Features from "./components/Features";
import Stats from "./components/Stats";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="grain-overlay relative min-h-screen overflow-x-hidden bg-base text-white">
      <Navbar />
      <main className="relative z-[2]">
        <Hero />
        <Logos />
        <Features />
        <Stats />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
