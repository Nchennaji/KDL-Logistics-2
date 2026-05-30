import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Settings, Truck } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "How It Works", path: "/how-it-works" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact", path: "/contact" },
  ];

  const isHome = location.pathname === "/";
  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled || !isHome ? "bg-white shadow-md text-brand-blue py-3" : "bg-transparent text-white py-5"
  }`;

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-brand-orange text-white p-2 rounded-lg shadow-sm group-hover:scale-105 transition-transform">
                <Truck className="w-6 h-6 md:w-7 md:h-7" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-xl md:text-2xl font-bold tracking-tight leading-none group-hover:text-brand-orange transition-colors">
                  KDL Logistics
                </span>
                <span className="text-[10px] md:text-xs font-semibold tracking-wider uppercase opacity-80 mt-0.5">
                  Kinshasa Delivery Link
                </span>
              </div>
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="font-medium hover:text-brand-orange transition"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-brand-orange text-white px-5 py-2 rounded-full font-medium hover:bg-orange-500 transition shadow-md"
            >
              Book a Delivery
            </Link>
            <Link to="/admin" title="Admin Dashboard">
              <Settings className="w-5 h-5 hover:text-brand-orange transition" />
            </Link>
          </div>
          <div className="md:hidden flex items-center">
             <Link to="/admin" className="mr-4 mt-1" title="Admin Dashboard">
              <Settings className="w-5 h-5 hover:text-brand-orange transition" />
            </Link>
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white text-brand-blue shadow-xl border-t border-gray-100 absolute w-full left-0 mt-3 pt-2 pb-4">
          <div className="flex flex-col space-y-4 px-4 pt-2">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="font-medium hover:text-brand-orange transition pb-2 border-b border-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-brand-orange text-white text-center px-5 py-3 rounded-full font-medium hover:bg-orange-500 transition shadow-sm mt-2"
              onClick={() => setIsOpen(false)}
            >
              Book a Delivery
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
