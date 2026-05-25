import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-20 lg:py-32 flex items-center justify-center min-h-[60vh]">
      {/* High-Impact Full-Screen Background */}
      <div
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579165466541-7183efec1942?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-50 mix-blend-multiply"
      />

      {/* Deep Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />

      {/* Decorative Light Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content Side */}
          <div className="flex flex-col items-start text-left animate-in fade-in slide-in-from-left-8 duration-1000">

            {/* Premium Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-8 tracking-tight max-w-4xl">
              Excellence in <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400">Life Sciences.</span> Compassion in Care.
            </h1>

            {/* Refined Subheading */}
            <p className="text-lg lg:text-xl text-slate-300 leading-relaxed mb-12 max-w-2xl font-medium">
              Innovating Pharma Materials and Drug Development through a skilled workforce.
              We turn complex chemistry into simple solutions with a dedicated focus on
              enhancing value for our global partners.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-6 mb-16 w-full sm:w-auto">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-teal-500 text-white rounded-full font-bold shadow-2xl shadow-teal-500/30 hover:bg-teal-400 hover:scale-105 transition-all duration-300 transform"
              >
                Start Inquiry
                <ArrowRight size={22} />
              </Link>
              <Link
                to="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-white/5 text-white border border-white/10 rounded-full font-bold hover:bg-white/10 transition-all duration-300 backdrop-blur-md"
              >
                Explore Our Portfolio
              </Link>
            </div>

            {/* Trust Highlights */}
            <div className="flex flex-wrap items-center gap-12 border-t border-white/10 pt-12 w-full opacity-80">
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-white mb-1">2012</span>
                <span className="text-[10px] text-teal-400 uppercase font-bold tracking-[0.2em]">Foundation</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-white mb-1">500+</span>
                <span className="text-[10px] text-teal-400 uppercase font-bold tracking-[0.2em]">API Products</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-extrabold text-white mb-1">GMP</span>
                <span className="text-[10px] text-teal-400 uppercase font-bold tracking-[0.2em]">Certified</span>
              </div>
            </div>
          </div>

          {/* Image Side */}
          <div className="hidden lg:block relative group animate-in fade-in zoom-in-95 duration-1000 lg:-mt-32">
            <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 to-indigo-500/30 rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 aspect-[4/3]">
              <img
                src="/assets/images/situational/home_hero_situational.png"
                alt="Medroverz Excellence"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
            </div>

            {/* Floating Achievement Card */}
            <div className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-2xl animate-bounce-slow">
              <div className="text-teal-400 font-bold text-sm mb-1 uppercase tracking-wider">Quality Focused</div>
              <div className="text-white text-lg font-bold italic">"Turning complex chemistry into solutions"</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
