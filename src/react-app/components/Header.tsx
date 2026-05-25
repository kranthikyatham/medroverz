import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  {
    name: "Our Products",
    path: "/products",
    dropdown: [
      { name: "Active Pharmaceutical Ingredients (APIS)", path: "/products/apis" },
      { name: "Intermediates", path: "/products/intermediates" },
      { name: "Finished Formulations", path: "/products/finished-formulations" },
      { name: "Pellets", path: "/products/pellets" },
      { name: "Fine Chemicals", path: "/products/fine-chemicals" },
      { name: "Impurities", path: "/products/impurities" },
      { name: "Nutraceuticals", path: "/products/nutraceuticals" },
      { name: "Excipients", path: "/products/excipients" },
    ]
  },
  {
    name: "Drug Development",
    path: "/drug-development/overview",
    dropdown: [
      { name: "Drug Development Overview", path: "/drug-development/overview" },
      { name: "Small Molecule Process Development", path: "/drug-development/small-molecule" },
      { name: "Tech Transfer, Process Safety & Validation Services", path: "/drug-development/tech-transfer" },
    ]
  },
  {
    name: "Services",
    path: "/services",
    dropdown: [
      { name: "CDSCO & State FDA licenses", path: "/services/cdsco-fda" },
      { name: "WHO-GMP & Schedule M support", path: "/services/who-gmp" },
      { name: "Plant documentation & inspections", path: "/services/plant-doc" },
    ]
  },
  { name: "Contact", path: "/contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group transition-all duration-300">
            <img
              src="/assets/medroverz-logo.png"
              alt="Medroverz"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div key={link.name} className="relative group">
                {link.dropdown ? (
                  <div
                    className={`px-4 py-2 rounded-md text-sm font-bold transition-all duration-200 flex items-center gap-1 cursor-default ${location.pathname.startsWith(link.path)
                      ? "text-teal-600 bg-teal-50/50"
                      : "text-foreground/80 hover:text-foreground hover:bg-muted"
                      }`}
                  >
                    {link.name}
                    <ChevronDown size={14} className="opacity-50 group-hover:rotate-180 transition-transform" />
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={`px-4 py-2 rounded-md text-sm font-bold transition-all duration-200 flex items-center gap-1 ${location.pathname === link.path
                      ? "bg-teal-600 text-white shadow-md shadow-teal-500/20"
                      : "text-foreground/80 hover:text-foreground hover:bg-muted"
                      }`}
                  >
                    {link.name}
                  </Link>
                )}

                {link.dropdown && (
                  <div className="absolute top-full left-0 mt-1 w-72 bg-white border border-border rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-300 z-50 py-3 px-2">
                    {link.dropdown.map((subItem) => (
                      <Link
                        key={subItem.path}
                        to={subItem.path}
                        className="block px-4 py-3 text-[13px] font-bold text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-foreground hover:bg-slate-100 transition-all active:scale-95 shadow-sm border border-slate-200"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-6 border-t border-slate-100 max-h-[75vh] overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <div key={link.name} className="px-2">
                  {link.dropdown ? (
                    <div className="py-3 px-4 text-sm font-black text-slate-400 uppercase tracking-widest bg-slate-50/50 rounded-2xl mb-1 mt-2">
                      {link.name}
                    </div>
                  ) : (
                    <Link
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-4 py-4 rounded-2xl text-[15px] font-bold transition-all duration-200 block ${location.pathname === link.path
                        ? "bg-teal-600 text-white shadow-lg shadow-teal-500/20"
                        : "text-slate-600 hover:bg-slate-50"
                        }`}
                    >
                      {link.name}
                    </Link>
                  )}
                  {link.dropdown && (
                    <div className="flex flex-col gap-1 py-1">
                      {link.dropdown.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`px-4 py-3 text-sm font-bold transition-all rounded-xl ${location.pathname === subItem.path
                            ? "text-teal-600 bg-teal-50 font-black"
                            : "text-slate-500 hover:text-teal-600 hover:bg-slate-50"
                            }`}
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
