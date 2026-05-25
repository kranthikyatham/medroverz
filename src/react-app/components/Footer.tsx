import { Link } from "react-router";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div className="font-extrabold text-2xl text-white tracking-tight uppercase">
                Medroverz
              </div>
              <div className="h-1 w-12 bg-teal-500 mt-1 rounded-full" />
            </div>
            <div className="space-y-1">
              <p className="text-teal-400 text-xs font-bold uppercase tracking-wider">
                Healthcare Services
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Registered / Active • Incorporated Feb 2024
              </p>
              <p className="text-slate-500 text-[11px] leading-relaxed italic">
                (as of 2025 filings)
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-teal-400 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["Partners", "We are hiring", "About Us", "Careers", "Blog", "News & Events", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Contact Us" ? "/contact" : item === "About Us" ? "/about" : "#"}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-teal-400 mb-4">
              Our Chemistry
            </h3>
            <ul className="space-y-2">
              {[
                "Cyanation",
                "Grignard",
                "Halogenation",
                "Hydrogenation",
                "Biocatalysis",
                "Suzuki Coupling",
              ].map((item) => (
                <li key={item}>
                  <span className="text-slate-400 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-teal-400 mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-teal-400 mt-0.5 flex-shrink-0" />
                <span className="text-slate-400 text-sm">info@medroverz.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-teal-400 mt-1 flex-shrink-0" />
                <span className="text-slate-400 text-sm">+91-XXXXXXXXXX</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-teal-400 mt-1 flex-shrink-0" />
                <span className="text-slate-400 text-sm leading-relaxed">
                  Plot No-16, Dammaiguda Nagaram,<br />
                  KV Rangareddy, Hyderabad,<br />
                  Telangana, 500083, India
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} MEDROVERZ Pharma. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy" className="text-slate-500 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-slate-500 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
