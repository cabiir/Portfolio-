import { Link, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openWhatsApp = () => {
    window.open(`https://wa.me/252613916102`, "_blank");
  };

  return (
    <>
      {/* Desktop Header */}
      <header
        className={`hidden sm:block fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "py-1 bg-red-950/95 shadow-lg" : "py-3 bg-red-950/80"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <NavLink
            to="/"
            className="flex items-center group"
            onClick={() => setMobileMenuOpen(false)}
          >
            <h1 className="text-3xl text-white font-bold group-hover:text-red-400 transition-colors duration-300">
              Abiir
              <span className="text-red-500 text-3xl">.</span>
            </h1>
          </NavLink>

          {/* Navigation */}
          <nav className="flex items-center gap-8">
            <ul className="flex gap-8">
              {[
                { path: "/", name: "Home" },
                { path: "/about", name: "About" },
                { path: "/skills", name: "Skills" },
                { path: "/contact", name: "Contact" },
              ].map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `text-lg font-medium px-3 py-2 rounded-md transition-colors duration-300 ${
                        isActive
                          ? "text-white bg-gradient-to-r from-red-500 to-red-600"
                          : "text-gray-300 hover:text-white hover:bg-red-900/50"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* WhatsApp Button */}
            <button
              onClick={openWhatsApp}
              className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-5 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 ml-4"
            >
              {/* <FontAwesomeIcon icon={faWhatsapp} className="text-white text-lg" /> */}
              <i class="fa-brands fa-whatsapp text-white text-lg "></i>
              <span className="hidden lg:inline">Contact</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Header */}
      <header className="sm:hidden fixed w-full z-50 bg-red-950/95 py-3 px-4">
        <div className="flex justify-between items-center">
          <NavLink to="/" className="flex items-center group">
            <h1 className="text-2xl text-white font-bold group-hover:text-red-400 transition-colors duration-300">
              Abiir
              <span className="text-red-500 text-2xl">.</span>
            </h1>
          </NavLink>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white focus:outline-none"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-red-950 shadow-lg py-4 px-6">
            <ul className="space-y-4">
              {[
                { path: "/", name: "Home" },
                { path: "/about", name: "About" },
                { path: "/skills", name: "Skills" },
                { path: "/contact", name: "Contact" },
              ].map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block text-lg font-medium px-3 py-2 rounded-md transition-colors duration-300 ${
                        isActive
                          ? "text-white bg-gradient-to-r from-red-500 to-red-600"
                          : "text-gray-300 hover:text-white hover:bg-red-900/50"
                      }`
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
              <li>
                <button
                  onClick={() => {
                    openWhatsApp();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-5 py-2 rounded-lg transition-all duration-300"
                >
                  {/* <FontAwesomeIcon icon={faWhatsapp} className="text-white text-lg" /> */}
                   <i class="fa-brands fa-whatsapp text-white text-lg "></i>
                  WhatsApp
                </button>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* Spacer to prevent content from being hidden under fixed header */}
      <div className="h-16 sm:h-24"></div>
    </>
  );
}

export default Header;