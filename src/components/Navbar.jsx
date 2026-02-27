import { useState, useEffect } from "react";
import Dropdown from "./Dropdown";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openIndex, setOpenIndex] = useState(null); // For desktop hover
  const [mobileOpen, setMobileOpen] = useState(false); // Mobile menu toggle
  const [mobileDropdown, setMobileDropdown] = useState(null); // Mobile dropdown toggle

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menu = [
    { name: "Product", dropdown: ["Overview", "Features", "Integrations"] },
    { name: "Solutions", dropdown: ["Ecommerce", "SaaS", "Finance"] },
    { name: "Pricing" },
    { name: "Resources", dropdown: ["Blog", "Docs", "Support"] },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="text-xl font-bold">Chargeflow</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 relative">
          {menu.map((item, index) => (
            <li
              key={index}
              onMouseEnter={() => setOpenIndex(index)}
              onMouseLeave={() => setOpenIndex(null)}
              className="relative cursor-pointer"
            >
              <span className="hover:text-blue-600 transition">
                {item.name}
              </span>

              {item.dropdown && openIndex === index && (
                <Dropdown items={item.dropdown} />
              )}
            </li>
          ))}
        </ul>

        {/* Desktop Button */}
        <button className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
          Get Started
        </button>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          ☰
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white w-full shadow-lg mt-1">
          {menu.map((item, index) => (
            <div key={index} className="border-b border-gray-200">
              <div
                className="flex justify-between items-center px-4 py-3 cursor-pointer"
                onClick={() =>
                  item.dropdown
                    ? setMobileDropdown(
                        mobileDropdown === index ? null : index
                      )
                    : setMobileOpen(false) // close menu if no dropdown
                }
              >
                <span>{item.name}</span>
                {item.dropdown && <span>{mobileDropdown === index ? "▲" : "▼"}</span>}
              </div>

              {/* Mobile Dropdown */}
              {item.dropdown && mobileDropdown === index && (
                <div className="bg-gray-50">
                  {item.dropdown.map((sub, subIndex) => (
                    <div
                      key={subIndex}
                      className="px-6 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() => setMobileOpen(false)}
                    >
                      {sub}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}