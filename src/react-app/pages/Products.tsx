import Layout from "@/react-app/components/Layout";
import { Link } from "react-router";
import {
  Pill,
  Layers,
  FileCheck,
  FlaskConical,
  ArrowRight,
  Search,
  Beaker,
  TestTube2
} from "lucide-react";

const apiProducts = [
  "Amlodipine Besylate",
  "Atomoxetine HCl",
  "Atorvastatin Calcium",
  "Azilsartan Medoxomil",
  "Bivalirudin",
  "Dabigatran Etexilate",
  "Dapagliflozin",
  "Dexlansoprazole",
  "Duloxetine HCl",
  "Empagliflozin",
  "Edoxaban Tosylate",
  "Ipragliflozin",
  "Ivacaftor",
  "Linagliptin",
  "Losartan Potassium",
  "Mirabegron",
  "Olmesartan Medoxomil",
  "Omeprazole",
  "Pantoprazole Sodium",
  "Prasugrel",
  "Rivaroxaban",
  "Semaglutide",
  "Telmisartan",
  "Valsartan Sacubitril",
];

const intermediates = [
  "Methyl Phenyl Acetate",
  "Omeprazole Intermediates",
  "Pantoprazole Intermediates",
  "Atorvastatin Intermediates",
  "Key Starting Materials (KSM)",
  "Advanced Building Blocks",
  "Chiral Intermediates",
  "Custom Intermediates",
  "Fine Chemicals",
];

const finishedProducts = [
  "Esomeprazole Pellets",
  "Itraconazole IR Pellets",
  "Lansoprazole Pellets",
  "Omeprazole Pellets",
  "Pantoprazole Sodium Pellets",
  "Duloxetine HCl Pellets",
  "Orlistat IR Pellets",
  "Tamsulosin HCl SR Pellets",
  "Venlafaxine HCl SR Pellets",
  "Metformin ER Granules",
  "Paracetamol MR Granules",
  "Nutraceuticals & Excipients",
];

const impurities = [
  "Process Impurities (Organic)",
  "Inorganic Impurities",
  "Degradation Products",
  "Metabolites & Enantiomers",
  "Nitrosamine Impurities",
  "Genotoxic Impurities",
  "Certified Reference Standards",
];

const productCategories = [
  {
    icon: Pill,
    title: "APIs",
    subtitle: "Active Pharmaceutical Ingredients",
    description: "Diverse portfolio of over 100 APIs for the global generics market. Our research-driven approach ensures high-quality manufacturing of complex molecules meeting USP, EP, and BP specifications.",
    items: apiProducts,
    color: "teal",
    features: ["GMP Certified", "DMF Support", "Global Compliance"],
    image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2080&auto=format&fit=crop"
  },
  {
    icon: Layers,
    title: "Advanced Intermediates",
    subtitle: "Building Blocks & Fine Chemicals",
    description: "Key Starting Materials (KSM) and pharmaceutical intermediates necessary in API production. We provide documentation support and cost-effective scaling for complex chemical structures.",
    items: intermediates,
    color: "cyan",
    features: ["DMF Filing Support", "Scalable Process", "High-Quality QC/QA"],
    image: "https://images.unsplash.com/photo-1532187875620-1b4138283f6b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: Beaker,
    title: "Formulations & Pellets",
    subtitle: "Sustained & Special Release",
    description: "Free-flowing spherical particles facilitating fast dissolution and sustained release. We partner with the best pelletization experts to provide high-quality therapeutic solutions.",
    items: finishedProducts,
    color: "emerald",
    features: ["Taste Masking", "Sustained Release", "Advanced NDDS"],
    image: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?q=80&w=2070&auto=format&fit=crop"
  },
  {
    icon: FileCheck,
    title: "Impurities & Standards",
    subtitle: "Analytical Standards",
    description: "Comprehensive impurity profiling to ensure safety and efficacy. We supply enantiomers, organic, and inorganic impurities for R&D and production needs.",
    items: impurities,
    color: "teal",
    features: ["Enantiomer Profiling", "Certified CoA", "Stability Data"],
    image: "https://images.unsplash.com/photo-1530210124550-912dc1381cb8?q=80&w=2070&auto=format&fit=crop"
  },
];

const colorClasses = {
  teal: {
    bg: "bg-teal-500",
    light: "bg-teal-50",
    border: "border-teal-200",
    text: "text-teal-700",
    badge: "bg-teal-100 text-teal-700",
  },
  cyan: {
    bg: "bg-cyan-500",
    light: "bg-cyan-50",
    border: "border-cyan-200",
    text: "text-cyan-700",
    badge: "bg-cyan-100 text-cyan-700",
  },
  emerald: {
    bg: "bg-emerald-500",
    light: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-700",
    badge: "bg-emerald-100 text-emerald-700",
  },
};

export default function Products() {
  return (
    <Layout>
      {/* ... (Hero section remains the same) */}
      <section className="relative bg-slate-900 py-12 lg:py-20 overflow-hidden flex items-center justify-center min-h-[40vh]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-fixed opacity-40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content Side */}
            <div className="text-left animate-in fade-in slide-in-from-left-8 duration-1000">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 tracking-tight">
                Comprehensive <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400">Product Portfolio.</span>
              </h1>
              <p className="text-xl lg:text-2xl text-slate-300 leading-relaxed max-w-2xl font-medium">
                High-quality APIs, advanced intermediates, and certified impurities
                supporting pharmaceutical development worldwide.
              </p>
            </div>

            {/* Image Side */}
            <div className="hidden lg:block relative group animate-in fade-in zoom-in-95 duration-1000">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 to-emerald-500/30 rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 aspect-[4/3]">
                <img
                  src="/assets/images/situational/products_hero_situational.png"
                  alt="Pharmaceutical Products"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16 lg:space-y-24">
            {productCategories.map((category, index) => {
              const colors = colorClasses[category.color as keyof typeof colorClasses];
              const isEven = index % 2 === 0;

              return (
                <div
                  key={category.title}
                  className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${!isEven ? "lg:flex-row-reverse" : ""
                    }`}
                >
                  {/* Content */}
                  <div className="flex-1">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${colors.badge} text-sm font-medium mb-4`}>
                      <category.icon size={14} />
                      {category.subtitle}
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                      {category.title}
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                      {category.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      {category.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Items Grid */}
                    <div className="grid grid-cols-2 gap-2">
                      {category.items.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className={`w-1.5 h-1.5 rounded-full ${colors.bg}`} />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visual Card Side */}
                  <div className="flex-1 w-full relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/10 to-indigo-500/10 rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
                    <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100 aspect-[4/3]">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-x-8 bottom-8 p-6 bg-white/60 backdrop-blur-md rounded-2xl border border-white/40 shadow-xl">
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div>
                            <div className={`text-xl font-bold ${colors.text}`}>100+</div>
                            <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Products</div>
                          </div>
                          <div>
                            <div className={`text-xl font-bold ${colors.text}`}>99%</div>
                            <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Purity</div>
                          </div>
                          <div>
                            <div className={`text-xl font-bold ${colors.text}`}>GMP</div>
                            <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Certified</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Synthesis Note */}
      <section className="py-12 lg:py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532187875605-1ef6c237f142?q=80&w=2070&auto=format&fit=crop')] bg-cover opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-shrink-0">
              <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center shadow-2xl shadow-teal-500/30">
                <Beaker size={48} className="text-white" />
              </div>
            </div>
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-4xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                Can't Find What You Need?
              </h2>
              <p className="text-xl text-slate-300 leading-relaxed max-w-3xl font-medium">
                If the compound is not listed, MEDROVERZ can perform <strong className="text-teal-400">custom synthesis</strong> or <strong className="text-teal-400">scale-up</strong> as per
                your specific requirements. Our experienced team can develop and manufacture
                compounds from milligram to multi-kilogram scale.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-10 py-5 bg-teal-500 text-white rounded-full font-bold shadow-2xl shadow-teal-500/30 hover:bg-teal-400 hover:scale-105 transition-all duration-300 transform"
              >
                Start Inquiry
                <ArrowRight size={22} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Quality You Can Trust
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every product is backed by comprehensive documentation and rigorous quality control
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: FileCheck, title: "Certificate of Analysis", desc: "Detailed CoA for every batch" },
              { icon: TestTube2, title: "Purity Testing", desc: "HPLC, GC, and spectral data" },
              { icon: FlaskConical, title: "Stability Studies", desc: "ICH-compliant stability data" },
              { icon: Search, title: "Full Characterization", desc: "Complete structural confirmation" },
            ].map((item) => (
              <div
                key={item.title}
                className="text-center p-6 rounded-xl bg-slate-50 border border-border hover:border-teal-200 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 mx-auto rounded-lg bg-teal-100 flex items-center justify-center mb-4">
                  <item.icon size={22} className="text-teal-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
