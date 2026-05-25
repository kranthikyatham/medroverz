import Layout from "@/react-app/components/Layout";
import { Users, ShieldCheck, FileText, ClipboardList, TrendingUp } from "lucide-react";

export default function TechTransfer() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-slate-900 py-20 lg:py-32 overflow-hidden flex items-center justify-center min-h-[50vh]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532187875620-1b4138283f6b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-fixed opacity-40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 tracking-tight">
            Tech Transfer, Process <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-indigo-400">Safety & Validation.</span>
          </h1>
          <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-medium">
            Seamless translation of knowledge and rigorous process verification for clinical and commercial success.
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-slate-50 p-12 lg:p-20 rounded-[3rem] border border-slate-100 shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl -mr-32 -mt-32" />
                <div className="relative z-10 max-w-4xl">
                    <h2 className="text-3xl font-extrabold text-slate-900 mb-8 uppercase tracking-widest text-teal-600">The Critical Role of Tech Transfer</h2>
                    <p className="text-2xl text-slate-700 leading-relaxed font-medium mb-10">
                        We take a phase-appropriate approach to method transfer and validation. 
                        Whether we’re supporting an early-stage program with minimal existing data 
                        or a late-stage asset on the cusp of a U.S. FDA or EMA submission, 
                        we understand your needs and customize our systems accordingly.
                    </p>
                    <div className="h-1.5 w-32 bg-indigo-600 rounded-full" />
                </div>
            </div>
        </div>
      </section>

      {/* Grid Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <div className="flex flex-col gap-6">
                <div className="w-16 h-16 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-teal-600 shadow-xl group hover:bg-teal-600 hover:text-white transition-all duration-300">
                    <Users size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Seamless Transfers</h3>
                <p className="text-slate-600 leading-relaxed">
                    We bring the right team to the table, adapting to your program’s development phase and scale. 
                    Along with knowledge transfer and SOPs, MEDROVERZ works with you to further optimize your processes.
                </p>
            </div>
            {/* Feature 2 */}
            <div className="flex flex-col gap-6">
                <div className="w-16 h-16 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-indigo-600 shadow-xl group hover:bg-indigo-600 hover:text-white transition-all duration-300">
                    <ShieldCheck size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Smart Process Validation</h3>
                <p className="text-slate-600 leading-relaxed">
                    Highly competent at registering and validating processes, including DoE, critical parameters, and limits. 
                    We implement continued process verification (CPV) per U.S. FDA guidance.
                </p>
            </div>
            {/* Feature 3 */}
            <div className="flex flex-col gap-6">
                <div className="w-16 h-16 bg-white border border-slate-100 rounded-2xl flex items-center justify-center text-cyan-600 shadow-xl group hover:bg-cyan-600 hover:text-white transition-all duration-300">
                    <FileText size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Document Registration</h3>
                <p className="text-slate-600 leading-relaxed">
                    From CMC documentation to final NDA preparation, MEDROVERZ is a valuable resource. 
                    We draft the necessary validation protocols and reports to support your regulatory and filing needs.
                </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Management Section */}
      <section className="py-20 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="relative">
                    <div className="absolute -inset-10 bg-indigo-500/5 rounded-full blur-3xl" />
                    <img 
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                      alt="Project Management Partnership" 
                      className="relative rounded-[2.5rem] shadow-2xl z-10 transition-all duration-1000 group-hover:scale-105"
                    />
                </div>
                <div className="space-y-8">
                    <div className="inline-flex items-center gap-4">
                        <TrendingUp className="text-indigo-600" />
                        <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Your Partner for Tech Transfer</h2>
                    </div>
                    <p className="text-lg text-slate-600 leading-relaxed">
                        MEDROVERZ assigns a professional, dedicated project manager who takes ownership of your project 
                        and works closely with you to define and manage the project scope and deliverables. 
                    </p>
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                         <div className="flex items-start gap-4">
                            <ClipboardList className="text-teal-600 mt-1" size={24} />
                            <div>
                                <h4 className="font-bold text-slate-900">Single Point of Contact</h4>
                                <p className="text-sm text-slate-500">Simplify complexity with globally integrated project management.</p>
                            </div>
                         </div>
                         <div className="flex items-start gap-4">
                            <ShieldCheck className="text-teal-600 mt-1" size={24} />
                            <div>
                                <h4 className="font-bold text-slate-900">Seamless Project Execution</h4>
                                <p className="text-sm text-slate-500">Highest quality standards fulfilled on time and in full.</p>
                            </div>
                         </div>
                    </div>
                    <p className="text-slate-500 text-sm italic">
                        "Efficient exchange of information is critical. We communicate via routine progress reports 
                        and teleconferences at a frequency that meets your needs."
                    </p>
                </div>
            </div>
        </div>
      </section>
    </Layout>
  );
}
