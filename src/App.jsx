import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Integrations from "./components/Integrations";

const heroImages = [
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1740&q=80",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1740&q=80",
  "https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=1740&q=80",
];

export default function App() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div
        className="h-[70vh] md:h-[80vh] lg:h-[90vh] relative overflow-hidden transition-all duration-1000"
        style={{ backgroundImage: `url(${heroImages[currentImage]})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Content container with limited width (centered) */}
        <div className="relative mx-auto flex items-center justify-center h-full px-4">
          <div className="text-center max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Welcome to Chargeflow
            </h1>
            <p className="text-md md:text-xl lg:text-2xl text-gray-200 mb-6">
              Seamless payment & workflow integrations for your business
            </p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg transition">
              Get Started
            </button>
          </div>
        </div>
      </div>

      {/* Integrations Section */}
      <Integrations />
    </>
  );
}