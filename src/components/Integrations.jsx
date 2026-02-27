import { useEffect, useState } from "react";
import { integrationsData } from "../mockData/integrations";
import IntegrationCard from "./IntegrationCard";
import { motion, AnimatePresence } from "framer-motion";

export default function Integrations() {
  const [index, setIndex] = useState(0);

  // Auto Slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) =>
        prev === integrationsData.length - 3 ? 0 : prev + 1
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const visibleItems = integrationsData.slice(index, index + 3);

  return (
    <section className="py-24 bg-blue-50">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-12 text-gray-800">
          Integrations
        </h2>

        {/* Carousel Container */}
        <div className="relative h-[400px] overflow-hidden flex flex-col items-center">

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
            >
              {visibleItems.map((item, i) => (
                <IntegrationCard key={i} item={item} />
              ))}
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() =>
              setIndex(index === 0 ? integrationsData.length - 3 : index - 1)
            }
            className="px-4 py-2 bg-gray-300 rounded"
          >
            ↑
          </button>

          <button
            onClick={() =>
              setIndex(
                index === integrationsData.length - 3 ? 0 : index + 1
              )
            }
            className="px-4 py-2 bg-gray-300 rounded"
          >
            ↓
          </button>
        </div>

      </div>
    </section>
  );
}