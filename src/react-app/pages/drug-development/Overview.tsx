import Layout from "@/react-app/components/Layout";
import { Pill, Microscope, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export default function Overview() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-20 lg:py-32 overflow-hidden flex items-center justify-center min-h-[50vh]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1579152276506-dd02ef25458a?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-fixed opacity-40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 tracking-tight animate-in fade-in slide-in-from-bottom-8 duration-1000">
            API Drug <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-indigo-400">Development Services.</span>
          </h1>
          <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-medium animate-in fade-in slide-in-from-bottom-12 duration-1000">
            Complete and integrated services for active pharmaceutical ingredient (API) excellence.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-4">
                <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-teal-500" />
                <h2 className="text-sm font-bold text-teal-600 uppercase tracking-widest">Our Expertise</h2>
              </div>
              <h3 className="text-3xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Driving Efficiency in <br />
                <span className="text-teal-600 font-black">API Development</span>
              </h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Active pharmaceutical ingredient (API) drug development requires a range of services, 
                from seamless tech transfers and expert chemistry to strong supply chains. 
              </p>
              <p className="text-slate-600 leading-relaxed">
                At MEDROVERZ, as our partners’ needs grow, we invest in specialized equipment and training, 
                driving efficiency in API development. This enables us to support complex programs, 
                including highly potent APIs (HPAPIs) and advanced modalities like antibody-drug conjugates (ADCs).
              </p>
              
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="flex flex-col gap-2 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center text-white mb-2">
                    <Zap size={20} />
                  </div>
                  <div className="font-bold text-slate-900">High Efficiency</div>
                  <div className="text-sm text-slate-500 leading-relaxed">Optimized workflows and advanced technology.</div>
                </div>
                <div className="flex flex-col gap-2 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                  <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white mb-2">
                    <ShieldCheck size={20} />
                  </div>
                  <div className="font-bold text-slate-900">Proven Safety</div>
                  <div className="text-sm text-slate-500 leading-relaxed">Rigorous compliance and quality standards.</div>
                </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 to-indigo-500/30 rounded-[3rem] blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100 aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop"
                  alt="API Development Lab"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Interlink */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900">Explore Our Specialized Services</h2>
            <p className="text-slate-500 mt-4">Dedicated solutions for every stage of your drug development journey.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Link 
              to="/drug-development/small-molecule"
              className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-teal-500/30 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-8 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                <Microscope size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Small Molecule Process Development</h3>
              <p className="text-slate-600 leading-relaxed mb-6">Evaluation, design of synthetic routes, risk assessments, and clinical trial manufacturing.</p>
              <div className="flex items-center gap-2 text-teal-600 font-bold group-hover:gap-4 transition-all">
                Learn More <ArrowRight size={18} />
              </div>
            </Link>

            <Link 
              to="/drug-development/tech-transfer"
              className="group p-10 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-indigo-500/30 transition-all duration-500"
            >
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                <Pill size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Tech Transfer & Validation</h3>
              <p className="text-slate-600 leading-relaxed mb-6">Seamless knowledge transfer, process verification, and comprehensive regulatory documentation.</p>
              <div className="flex items-center gap-2 text-indigo-600 font-bold group-hover:gap-4 transition-all">
                Learn More <ArrowRight size={18} />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
