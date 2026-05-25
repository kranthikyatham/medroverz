import Layout from "@/react-app/components/Layout";
import {
  FlaskRound,
  MapPin,
  Calendar,
  Activity,
  HeartPulse
} from "lucide-react";


export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-12 lg:py-20 overflow-hidden text-white flex items-center justify-center min-h-[40vh]">
        {/* Heavenly Hero Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579165466541-7183efec1942?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-fixed opacity-40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content Side */}
            <div className="text-left animate-in fade-in slide-in-from-left-8 duration-1000">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 tracking-tight">
                Integrity. Imagination. <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400">Innovation.</span>
              </h1>
              <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed max-w-2xl font-medium">
                MEDROVERZ is a premier API exports and trading organization dedicated to
                enhancing value through custom research and manufacturing.
              </p>
            </div>

            {/* Image Side */}
            <div className="hidden lg:block relative group animate-in fade-in zoom-in-95 duration-1000">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 to-cyan-500/30 rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 aspect-[4/3]">
                <img
                  src="/assets/images/situational/about_hero_situational.png"
                  alt="Innovation at Medroverz"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are & Science-Business Synergy */}
      <section className="py-12 lg:py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=2070&auto=format&fit=crop')] bg-cover opacity-[0.03] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center gap-4 mb-8">
                <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-teal-500" />
                <h2 className="text-4xl font-extrabold tracking-tight flex items-center gap-4">
                  <span className="p-2.5 bg-teal-50 rounded-xl border border-teal-100 shadow-sm"><Activity className="text-teal-600" size={24} /></span>
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-teal-600">Who We Are</span>
                </h2>
              </div>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-medium">
                <p>
                  Medroverz offers the global bio-tech and pharmaceutical community a refreshingly
                  new approach for outsourcing chemistry services with a dedicated focus on
                  enhancing value for our customers. Our model is built on project-based
                  customer centricity in chemistry services.
                </p>
                <p>
                  Our team is committed to simplifying the outsourcing experience with
                  exceptional customer service, while ensuring transparency, accountability,
                  and reliability in terms of cost and deliveries. We work in seamless tandem
                  with our business development team to ensure innovation and timely execution.
                </p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-[2.5rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
              <div className="relative bg-white/70 backdrop-blur-xl border border-slate-100 p-10 lg:p-16 rounded-[2.5rem] shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full -mr-16 -mt-16 blur-2xl" />
                <h3 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-4">
                  <FlaskRound className="text-teal-600" size={28} />
                  Technical Excellence
                </h3>
                <p className="text-slate-600 mb-10 text-lg leading-relaxed">
                  By placing the highest emphasis on quality and intellectual property protection,
                  our multidisciplinary teams achieve the goals set forth by global pharmaceutical
                  professionals.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 backdrop-blur-sm group-hover:scale-105 transition-transform">
                    <div className="text-teal-600 font-extrabold text-3xl mb-1">Generic</div>
                    <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Development</div>
                  </div>
                  <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100 backdrop-blur-sm group-hover:scale-105 transition-transform">
                    <div className="text-cyan-600 font-extrabold text-3xl mb-1">NCE</div>
                    <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Specialization</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Profile (Replacing Our Journey) */}
      <section className="py-12 lg:py-20 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="inline-flex items-center gap-4 mb-6 relative">
              <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-teal-500" />
              <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight flex items-center gap-4">
                <span className="p-3 bg-teal-50 rounded-2xl border border-teal-100 shadow-sm"><Activity className="text-teal-600" size={32} /></span>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-teal-600">Company Profile</span>
              </h2>
              <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-cyan-500" />
            </div>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium mt-4">
              Key registration and operational details of our healthcare services organization.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100 p-8 xl:p-12 relative overflow-hidden group hover:shadow-cyan-500/5 hover:-translate-y-1 transition-all duration-500">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-500 to-cyan-500" />

              <div className="flex flex-col md:flex-row gap-12 items-start">
                {/* Left Side: Main Title */}
                <div className="md:w-5/12 space-y-6">
                  <div className="mb-6">
                    <div className="font-extrabold text-3xl text-slate-900 tracking-tight uppercase">
                      Medroverz
                    </div>
                    <div className="h-1.5 w-16 bg-gradient-to-r from-teal-500 to-cyan-500 mt-2 rounded-full" />
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-sm font-bold border border-emerald-200">
                    <Activity size={16} />
                    Registered / Active
                  </div>
                  <p className="text-slate-400 font-medium text-xs">(as of 2025 filings)</p>
                </div>

                {/* Right Side: Details Grid */}
                <div className="md:w-7/12 grid sm:grid-cols-2 gap-8">
                  {/* Date */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600 shadow-sm">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Incorporation Date</p>
                      <p className="text-slate-900 font-semibold">February 4, 2024</p>
                    </div>
                  </div>

                  {/* Industry */}
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500 shadow-sm">
                      <HeartPulse size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Industry</p>
                      <p className="text-slate-900 font-semibold">Healthcare Services</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex gap-4 sm:col-span-2">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shadow-sm">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Registered Office</p>
                      <p className="text-slate-800 font-medium leading-relaxed">
                        Plot No-16, Dammaiguda Nagaram,<br />
                        KV Rangareddy, Hyderabad,<br />
                        Telangana, 500083, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us & Prioritizing Quality Migration */}
      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Why Us? */}
            <div className="group space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="inline-flex items-center gap-4">
                <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-teal-500" />
                <div className="space-y-1">
                  <h2 className="text-3xl font-extrabold tracking-tight">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-teal-600">Why Us?</span>
                  </h2>
                  <p className="text-teal-600 font-bold uppercase tracking-widest text-xs">Laboratory Excellence</p>
                </div>
              </div>
              <div className="relative rounded-[2rem] overflow-hidden aspect-video shadow-xl border border-slate-100 mb-8">
                <img 
                  src="/assets/images/situational/why_us_ai.png" 
                  alt="Laboratory Excellence" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="text-slate-600 text-lg leading-relaxed font-medium">
                MEDROVERZ has expertise in finished formulations for both human and veterinary pharmaceutical markets. 
                Our products adhere to the pharmacopeia specified by our clients, and our dedicated sources ensure the highest quality delivery.
              </p>
            </div>

            {/* Prioritizing Quality */}
            <div className="group space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150">
              <div className="inline-flex items-center gap-4">
                <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-cyan-500" />
                <div className="space-y-1">
                  <h2 className="text-3xl font-extrabold tracking-tight">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-cyan-600">Prioritizing Quality</span>
                  </h2>
                  <p className="text-cyan-600 font-bold uppercase tracking-widest text-xs">Quality Assurance</p>
                </div>
              </div>
              <div className="relative rounded-[2rem] overflow-hidden aspect-video shadow-xl border border-slate-100 mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1563213126-a4273aed2016?q=80&w=2070&auto=format&fit=crop" 
                  alt="Quality Assurance Excellence" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="text-slate-600 text-lg leading-relaxed font-medium">
                Our finished formulations are sourced from manufacturers with strict guidelines throughout every step of production. 
                Our sources are GMP certified and like us, believe in safety and quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* R&D Commitment CTA */}
      <section className="py-12 lg:py-20 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[3rem] p-12 lg:p-20 relative overflow-hidden text-center lg:text-left flex flex-col lg:flex-row items-center gap-12">
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-transparent pointer-events-none" />
            <div className="relative z-10 flex-1">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">Ready to discuss your Research & Development goals?</h2>
              <p className="text-lg text-slate-300 mb-0">
                Our experts are ready to partner with you for timely execution and innovative chemistry solutions.
              </p>
            </div>
            <div className="relative z-10">
              <a href="/contact" className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-teal-500 hover:bg-teal-400 text-white font-bold transition-all hover:scale-105 shadow-lg shadow-teal-500/20">
                Connect with our Scientists
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
