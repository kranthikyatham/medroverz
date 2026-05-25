import {
  Network,
  FlaskConical,
  Pill,
  Factory,
  ArrowRightLeft,
  TestTube2,
  FileCheck2,
  Microscope,
  Target,
  Zap,
  ShieldCheck,
  Building2,
  Activity,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router";

const services = [
  { icon: Network, title: "Supply of APIs", desc: "To global formulators worldwide." },
  { icon: Pill, title: "Sourcing FDFs", desc: "Sourcing & distribution of finished dosage formulations for third-party branding." },
  { icon: FlaskConical, title: "Intermediates & KSMs", desc: "Supply of specialty chemicals to API manufacturers." },
  { icon: Factory, title: "Contract Manufacturing", desc: "Through strong partnerships with approved manufacturers." },
  { icon: ArrowRightLeft, title: "Technology Transfer", desc: "Comprehensive process support and technology transfer." },
  { icon: TestTube2, title: "CDMO Services", desc: "Advanced CDMO and custom synthesis services." },
  { icon: FileCheck2, title: "Regulatory Support", desc: "Expert regulatory support for global markets." },
  { icon: Microscope, title: "R&D Services", desc: "Through our state-of-the-art dedicated laboratory in Hyderabad." }
];

const pillars = [
  {
    icon: Target,
    title: "Our Approach",
    desc: "At Medroverz, we bring a customer-centric, project-based approach to pharmaceutical outsourcing. Our focus is on delivering high-value chemistry solutions tailored to client requirements, ensuring flexibility, compliance, and scalability."
  },
  {
    icon: Zap,
    title: "Our Strength",
    desc: "With strong expertise in international marketing and advanced R&D, we collaborate with global pharmaceutical companies to successfully achieve their development and commercialization goals."
  },
  {
    icon: ShieldCheck,
    title: "Our Commitment",
    desc: "We are committed to delivering end-to-end pharmaceutical solutions—from raw materials to finished products—making Medroverz a trusted partner for all pharma needs."
  }
];

export default function AboutSection() {
  return (
    <div className="bg-white">
      <section className="py-8 lg:py-12 bg-slate-50 relative overflow-hidden">
        {/* Background aesthetics */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-teal-400/10 blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-400/10 blur-[100px]" />
          {/* Subtle grid pattern Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          {/* Intro Section */}
          <div className="text-center max-w-5xl mx-auto mb-20 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-teal-100 text-teal-800 text-sm font-bold tracking-wide uppercase shadow-sm mx-auto">
              <Building2 size={16} className="text-teal-600" />
              About Medroverz
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-relaxed">
              The Strategic Bridge in <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-500">Global Pharma</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-medium">
              Medroverz is a one-stop solution for the global pharmaceutical industry, seamlessly connecting API manufacturers, formulators, and third-party brand owners. We act as a strategic bridge, enabling the smooth flow of APIs to formulators and finished dosage formulations (FDFs) to brand partners—ensuring efficiency, quality, and speed to market.
            </p>
          </div>

          {/* What We Do - Card Grid */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">What We Do</h3>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">We offer a comprehensive range of pharmaceutical services designed to support the entire product lifecycle.</p>
              <div className="w-24 h-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 mx-auto rounded-full" />
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, idx) => (
                <div
                  key={idx}
                  className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-100 hover:border-teal-200 transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-cyan-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out z-10" />

                  {/* Subtle icon background */}
                  <div className="absolute -right-6 -bottom-6 opacity-5 group-hover:opacity-10 transition-opacity duration-300">
                    <service.icon size={120} />
                  </div>

                  <div className="w-14 h-14 rounded-xl bg-teal-50 flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-teal-500 group-hover:to-cyan-600 transition-all duration-300 shadow-sm relative z-10">
                    <service.icon size={28} className="text-teal-600 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-700 transition-colors relative z-10">
                    {service.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed relative z-10">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Heavenly Story Section */}
      <section className="py-10 lg:py-16 relative bg-white overflow-hidden border-y border-slate-50">
        {/* Heavenly Background Decoration */}
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1512138411135-cc0495f51275?q=80&w=2070&auto=format&fit=crop')] bg-cover opacity-[0.03] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Visuals Column */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-[2.5rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
              <div className="relative bg-white/70 backdrop-blur-xl border border-slate-100 p-10 lg:p-16 rounded-[2.5rem] shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full -mr-16 -mt-16 blur-2xl" />
                <h3 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-4">
                  <Activity className="text-teal-600" size={28} />
                  Reliable Operations
                </h3>
                <p className="text-slate-600 mb-10 text-lg leading-relaxed">
                  We prioritize safety and quality in every step. Our suppliers are GMP certified
                  and follow international guidelines for pharmaceutical production.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="p-6 bg-teal-50/50 rounded-3xl border border-teal-100 backdrop-blur-sm group-hover:scale-105 transition-transform">
                    <div className="text-teal-600 font-extrabold text-3xl mb-1">GMP</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Standard</div>
                  </div>
                  <div className="p-6 bg-cyan-50/50 rounded-3xl border border-cyan-100 backdrop-blur-sm group-hover:scale-105 transition-transform">
                    <div className="text-cyan-600 font-extrabold text-3xl mb-1">USP</div>
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Compliant</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="space-y-10">
              <div className="inline-flex items-center gap-4 mb-2">
                <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-teal-500" />
                <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight flex items-center gap-4">
                  <span className="p-2.5 bg-teal-50 rounded-xl border border-teal-100 shadow-sm"><FlaskConical className="text-teal-600" size={24} /></span>
                  Our Story
                </h2>
              </div>
              <p className="text-2xl text-slate-500 font-medium leading-relaxed italic">
                "Turning complex chemistry into simple solutions through innovation and integrity."
              </p>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-medium">
                <p>
                  Medroverz is an API exports and trading organization focused on providing
                  high-quality chemistry services to the global pharmaceutical community.
                </p>
                <p>
                  Established in 2012, our organization has evolved through a journey of
                  scientific pursuit that began in 2003, now leading with an integrated
                  research powerhouse.
                </p>
              </div>
              <div className="pt-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 text-teal-600 font-bold hover:gap-5 transition-all"
                >
                  Learn More About Us <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 3 Pillars */}
      <section className="py-10 lg:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="relative p-8 lg:p-10 rounded-[2.5rem] bg-white shadow-xl border border-slate-100 overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1"
              >
                <div className="absolute -right-16 -top-16 w-56 h-56 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-full blur-3xl group-hover:bg-teal-100/60 transition-colors duration-700 pointer-events-none" />
                <div className="relative z-10 h-full flex flex-col">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center mb-8 shadow-lg shadow-teal-500/30 transform group-hover:rotate-6 group-hover:scale-110 transition-transform duration-500">
                    <pillar.icon size={36} className="text-white drop-shadow-md" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900 mb-5 tracking-tight">{pillar.title}</h3>
                  <div className="h-1 w-12 bg-teal-100 mb-6 group-hover:w-24 group-hover:bg-teal-400 transition-all duration-500 rounded-full"></div>
                  <p className="text-slate-600 leading-relaxed text-lg flex-grow">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
