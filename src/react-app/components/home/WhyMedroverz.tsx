import { Award, FlaskConical, Truck, Handshake } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Quality-Driven Approach",
    description: "Rigorous quality controls at every stage ensuring pharmaceutical excellence.",
  },
  {
    icon: FlaskConical,
    title: "Strong R&D Backbone",
    description: "Dedicated research team pushing the boundaries of pharmaceutical innovation.",
  },
  {
    icon: Truck,
    title: "Reliable Global Supply",
    description: "Efficient logistics and supply chain ensuring timely delivery worldwide.",
  },
  {
    icon: Handshake,
    title: "Trusted Pharma Partner",
    description: "Building lasting relationships through transparency and accountability.",
  },
];

export default function WhyMedroverz() {
  return (
    <section className="py-10 lg:py-16 bg-slate-900 text-white relative overflow-hidden">
      {/* Heavenly Background for Why Medroverz */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2050&auto=format&fit=crop')] bg-cover opacity-15 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/60 via-slate-900/40 to-slate-900" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-teal-500" />
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight flex items-center gap-4">
              <span className="p-3 bg-white/10 rounded-2xl border border-white/20 shadow-sm"><Award className="text-teal-400" size={32} /></span>
              Why Medroverz
            </h2>
            <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-indigo-500" />
          </div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto font-medium mt-4">The fundamental values that make us a trusted partner for global leaders.</p>
        </div>

        {/* Reasons Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group bg-white/5 backdrop-blur-md rounded-[2.5rem] p-10 border border-white/10 hover:bg-white/10 hover:border-teal-500/30 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center mb-8 shadow-xl shadow-teal-500/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <reason.icon size={32} className="text-white" />
              </div>

              {/* Content */}
              <h3 className="font-extrabold text-2xl text-white mb-4 tracking-tight">
                {reason.title}
              </h3>
              <p className="text-slate-400 text-lg leading-relaxed font-medium">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
