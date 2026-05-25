import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="py-10 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-slate-900 rounded-[3rem] p-10 lg:p-16 text-center overflow-hidden shadow-3xl">
          {/* Heavenly Background for CTA */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=2071&auto=format&fit=crop')] bg-cover opacity-30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/40 to-slate-900/90" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl sm:text-6xl font-extrabold text-white mb-10 leading-tight tracking-tight text-center">
              Ready to Innovate <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">Together?</span>
            </h2>
            <p className="text-2xl text-teal-50 mb-14 font-medium leading-relaxed text-center">
              Join the hundreds of pharmaceutical companies leveraging our expert research
              and high-quality manufacturing facilities.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-12 py-5 bg-teal-500 text-white rounded-full font-bold shadow-2xl shadow-teal-500/30 hover:bg-teal-400 hover:scale-105 transition-all duration-300 transform"
              >
                Inquire Today
                <ArrowRight size={22} />
              </Link>
              <Link
                to="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-12 py-5 bg-white/10 text-white border border-white/20 rounded-full font-bold hover:bg-white/20 transition-all duration-300 backdrop-blur-md"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
