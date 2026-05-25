import Layout from "@/react-app/components/Layout";
import { FlaskConical, Binary, CheckCircle2, Atom, Zap, Microscope } from "lucide-react";

const capabilities = [
  "Lactamization", "Mixed anhydride formation", "Nucleophilic aromatic substitution", "Amidation",
  "SN2 epoxide ring-opening", "Buchwald-Hartwig amination", "Classical resolution", "Sharpless asymmetric epoxidation",
  "Oxygen-sensitive coupling", "Heck and Vilsmeier coupling", "Esterification", "Hydrogenation",
  "Red-Al reduction", "Glycoside reduction", "Peroxide and hypochlorite oxidation", "Fleming-Tamao oxidation"
];

export default function SmallMolecule() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-20 lg:py-32 overflow-hidden flex items-center justify-center min-h-[50vh]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532187875620-1b4138283f6b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-fixed opacity-40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 tracking-tight">
            Small Molecule <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-indigo-400">Process Development.</span>
          </h1>
          <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-medium">
            Collaboration, transparency, and scientific excellence in synthetic route design and clinical manufacturing.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative flex-1">
               <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/10 to-indigo-500/10 rounded-[3rem] blur-2xl" />
               <div className="relative bg-slate-50 rounded-[2.5rem] p-12 border border-slate-100 shadow-xl overflow-hidden aspect-square flex flex-col justify-center">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full -mr-32 -mt-32 blur-3xl" />
                  <div className="relative z-10 flex flex-col gap-6">
                    <Microscope size={48} className="text-teal-600 mb-2" />
                    <h2 className="text-3xl font-extrabold text-slate-900">Collaboration & Transparency</h2>
                    <p className="text-slate-600 leading-relaxed text-lg">
                      At MEDROVERZ, we recognize the need for collaboration and transparency throughout small molecule process development. 
                      Our clients are part of the process, with visibility into the key decisions that impact the long-term safety and 
                      efficiency of the pharmaceutical manufacturing process.
                    </p>
                  </div>
               </div>
            </div>

            <div className="flex-1 space-y-8">
              <p className="text-slate-600 leading-relaxed text-lg">
                Our comprehensive services include everything from the evaluation and design of synthetic routes to 
                risk assessments, process and method validation, and clinical trial manufacturing – all customized 
                to meet your scientific, business, and regulatory needs.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-teal-50 rounded-2xl border border-teal-100">
                  <CheckCircle2 className="text-teal-600 flex-shrink-0" />
                  <span className="font-bold text-slate-800 uppercase tracking-tight">Evaluation & Design of Synthetic Routes</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <CheckCircle2 className="text-indigo-600 flex-shrink-0" />
                  <span className="font-bold text-slate-800 uppercase tracking-tight">Clinical Trial Manufacturing</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                  <CheckCircle2 className="text-slate-400 flex-shrink-0" />
                  <span className="font-bold text-slate-800 uppercase tracking-tight">Customized Scientific & Regulatory Alignment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Dive Sections */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Box 1 */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all duration-500 group">
              <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-teal-600 transition-colors">
                <FlaskConical size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Complex Chemistry</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Supporting C-C and C-heteratom bond formation, chiral chemistry, and REDOX reactions. 
                Extensive on-scale experience with highly telescoped processes.
              </p>
            </div>
            {/* Box 2 */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all duration-500 group">
              <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 transition-colors">
                <Zap size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Process Control</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Enhancing control using Fourier Transform Infra-Red, Lasentec FBRM, and 
                Raman Process Analytical Technology (PAT) modeling applications.
              </p>
            </div>
            {/* Box 3 */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 hover:shadow-2xl transition-all duration-500 group">
              <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-cyan-600 transition-colors">
                <Binary size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Analytical Support</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Robust analytical method development to safeguard therapy quality as it advances towards commercialization. 
                Fully integrated regulatory filings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities List */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 flex items-center justify-center gap-4">
               <Atom className="text-teal-600" />
               Specialized Capabilities
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {capabilities.map(cap => (
              <div key={cap} className="px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-700 font-bold text-sm flex items-center gap-3 hover:bg-white hover:shadow-lg hover:border-teal-500/20 transition-all hover:scale-105 cursor-default">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                {cap}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Highlight */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h2 className="text-3xl font-bold mb-8 italic">"We bring together a diverse team of experts to design, analyze, and optimize your small molecule program."</h2>
           <div className="h-1 w-24 bg-teal-500 mx-auto rounded-full" />
        </div>
      </section>
    </Layout>
  );
}
