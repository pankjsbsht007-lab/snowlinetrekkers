import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight } from "lucide-react";
import { socialLinks } from "../data/social";
import logoImg from "../assets/logo3.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/treks", label: "Treks" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" }, // Added Gallery Page
  { to: "/contact", label: "Contact" },
  { to: "/rental-gear", label: "Rental Gear" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // 1. Get the current URL path
  const location = useLocation(); 
  
  // 2. Check if we are on the Home page
  const isHomePage = location.pathname === "/";
  
  // 3. The navbar should be solid IF we have scrolled OR if we are not on the home page
  const isSolid = !isHomePage || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu automatically when the route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-white/95 backdrop-blur shadow-[0_4px_24px_-8px_rgba(10,26,61,0.15)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-3xl px-5 sm:px-8 flex items-center justify-between h-20">
        <NavLink to="/" className="flex items-center gap-2 shrink-0">
          <img 
            src={logoImg} 
            alt="Snowline Trekkers Logo" 
            className="h-10 w-auto object-contain" 
          />
          <span
            className={`font-display text-xl sm:text-2xl tracking-wide leading-none transition-colors ${
              isSolid ? "text-navy-900" : "text-white"
            }`}
          >
            Snowline Trekkers
          </span>
        </NavLink>

        <ul className="hidden md:flex items-center gap-9">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className="group relative"
              >
                {({ isActive }) => (
                  <span
                    className={`relative text-[13px] font-semibold tracking-[0.08em] uppercase pb-1 transition-colors ${
                      isSolid ? "text-navy-800" : "text-white"
                    } ${isActive ? "" : "opacity-90 group-hover:opacity-100"}`}
                  >
                    {link.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[2px] bg-blue-500 transition-all duration-300 ease-out ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className={`w-8 h-8 grid place-items-center rounded-full border transition-colors ${
                  isSolid ? "border-blue-100 text-navy-700 hover:bg-blue-600 hover:text-white hover:border-blue-600" : "border-white/30 text-white hover:bg-white/20"
                }`}>
                <Icon size={14} />
              </a>
            ))}
          </div>
          <NavLink to="/contact" className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-navy-800 text-white text-[13px] font-semibold tracking-wide px-6 py-2.5 transition-colors shadow-sm group">
            Plan Your Trek
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </NavLink>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className={`md:hidden p-2 rounded-lg ${isSolid ? "text-navy-900" : "text-white"}`}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out bg-white border-t border-blue-100 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-6 py-4 gap-1">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block py-2.5 text-base font-medium ${
                    isActive ? "text-blue-600" : "text-navy-800"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li className="pt-2">
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex w-full justify-center items-center rounded-full bg-blue-600 text-white text-sm font-semibold px-6 py-3"
            >
              Plan Your Trek
            </NavLink>
          </li>
          <li className="flex items-center justify-center gap-3 pt-4">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="w-9 h-9 grid place-items-center rounded-full bg-blue-50 text-navy-800 hover:bg-blue-600 hover:text-white transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </li>
        </ul>
      </div>
    </header>
  );
}
