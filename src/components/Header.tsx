import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const wrapRef = useRef(null);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  // Scroll: background + show brand after scroll
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on outside click + Escape
  useEffect(() => {
    const onMouseDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className={`transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6">
          <nav className="relative flex items-center justify-between h-16 md:h-20">
            {/* Brand (HIDDEN on top, shows after scroll) */}
            <div
              className={`transition-all duration-300 ${
                isScrolled
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <a href="#" className="flex flex-col leading-tight">
                <span className="text-lg md:text-xl font-bold tracking-tight">
                  Navraj Bhusal
                </span>
                <span className="text-xs md:text-sm text-muted-foreground">
                  Data Analyst
                </span>
              </a>
            </div>

            {/* Spacer so Menu stays on right */}
            <div className="flex-1" />

            {/* Menu + Dropdown */}
            <div ref={wrapRef} className="relative">
              <button
                type="button"
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
                onClick={() => setIsMenuOpen((p) => !p)}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-background/80 hover:bg-background text-sm font-medium shadow-sm transition"
              >
                {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
                <span>Menu</span>
              </button>

              {/* Dropdown centered under button */}
              <div
                className={`absolute left-1/2 top-full mt-3 -translate-x-1/2 transition-all duration-200 origin-top ${
                  isMenuOpen
                    ? "scale-100 opacity-100"
                    : "scale-95 opacity-0 pointer-events-none"
                }`}
              >
                <div className="w-64 rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-lg p-5 flex flex-col gap-3 text-center">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
