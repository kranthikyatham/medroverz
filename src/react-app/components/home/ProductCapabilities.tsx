import { Pill, Layers, FileCheck, Dna } from "lucide-react";

const capabilities = [
  {
    icon: Pill,
    title: "APIs",
    description:
      "Extensive portfolio of Active Pharmaceutical Ingredients meeting international quality standards.",
    color: "teal",
  },
  {
    icon: Layers,
    title: "Advanced Intermediates",
    description:
      "Complex pharmaceutical intermediates for diverse therapeutic categories.",
    color: "cyan",
  },
  {
    icon: FileCheck,
    title: "Drug Impurities & Reference Standards",
    description:
      "Certified impurities and reference standards for analytical method development.",
    color: "emerald",
  },
];

const colorClasses = {
  teal: {
    bg: "bg-teal-500",
    light: "bg-teal-50",
    border: "border-teal-200",
    text: "text-teal-700",
  },
  cyan: {
    bg: "bg-cyan-500",
    light: "bg-cyan-50",
    border: "border-cyan-200",
    text: "text-cyan-700",
  },
  emerald: {
    bg: "bg-emerald-500",
    light: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-700",
  },
};

export default function ProductCapabilities() {
  return (
    <section className="py-10 lg:py-16 bg-slate-50 relative overflow-hidden border-b border-slate-200">
      {/* Heavenly Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1579165466541-7183efec1942?q=80&w=2070&auto=format&fit=crop')] bg-cover opacity-[0.03] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20 text-center">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-teal-500" />
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight flex items-center gap-4">
              <span className="p-3 bg-teal-50 rounded-2xl border border-teal-100 shadow-sm"><Dna className="text-teal-600" size={32} /></span>
              Product Capabilities
            </h2>
            <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-cyan-500" />
          </div>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium mt-4">Delivering pharmaceutical excellence across key product categories.</p>
        </div>

        {/* Capabilities */}
        <div className="grid md:grid-cols-3 gap-8">
          {capabilities.map((cap) => {
            const colors = colorClasses[cap.color as keyof typeof colorClasses];
            return (
              <div
                key={cap.title}
                className={`relative rounded-2xl p-8 ${colors.light} border ${colors.border} hover:shadow-lg transition-shadow duration-300`}
              >
                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl ${colors.bg} flex items-center justify-center mb-6 shadow-lg`}
                >
                  <cap.icon size={28} className="text-white" />
                </div>

                {/* Content */}
                <h3 className={`font-bold text-xl ${colors.text} mb-3`}>
                  {cap.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {cap.description}
                </p>

                {/* Decorative number */}
                <div
                  className={`absolute top-4 right-4 text-6xl font-bold ${colors.text} opacity-10`}
                >
                  {capabilities.indexOf(cap) + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
