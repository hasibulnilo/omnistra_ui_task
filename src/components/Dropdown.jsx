import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Dropdown({ items }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-48">
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 bg-blue-500 text-white rounded"
      >
        Select an option
      </button>

      {/* Dropdown menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 bg-white shadow-lg rounded-lg mt-1 w-full max-h-60 overflow-auto z-50"
          >
            {items.map((item, index) => (
              <div
                key={index}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                onClick={() => {
                  console.log("Selected:", item);
                  setIsOpen(false);
                }}
              >
                {item}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}