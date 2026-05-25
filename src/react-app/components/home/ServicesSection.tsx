import { Star } from "lucide-react";

const categories = [
  {
    title: "Our Products",
    items: [
      "Active Pharmaceutical Ingredients (APIS)",
      "Intermediates",
      "Finished Formulations",
      "Pellets",
      "Fine Chemicals",
      "Impurities",
      "Nutraceuticals",
      "Excipients",
    ],
    path: "/products",
  },
  {
    title: "Drug Development",
    items: [
      "Contract Development Manufacturing Organization",
      "Contract Research Organization",
    ],
    path: "/services",
  },
  {
    title: "Regulatory Services",
    items: [
      "CDSCO & State FDA licenses",
      "WHO-GMP & Schedule M support",
      "Plant documentation & inspections",
    ],
    path: "/services",
  },
  {
    title: "Quick Links",
    items: [
      "Partners",
      "We are hiring",
      "About Us",
      "Careers",
      "Blog",
      "News & Events",
      "Contact Us",
    ],
    path: "/contact",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-600 text-xs font-bold uppercase tracking-widest mb-6">
            <Star size={14} />
            Our Core Competencies
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 mb-6">
            World-Class Pharmacy Solutions
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Simplifying the outsourcing experience with exceptional service, ensuring transparency, accountability, and reliability.
          </p>
        </div>

        {/* High-Level Pillars Overview */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.slice(0, 3).map((category) => (
            <div key={category.title} className="group bg-white rounded-3xl p-10 border border-slate-100 hover:border-teal-500/30 hover:shadow-2xl transition-all duration-500 text-center">
              <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center mb-8 mx-auto group-hover:bg-teal-600 transition-colors duration-300">
                <Star size={24} className="text-teal-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{category.title}</h3>
              <p className="text-slate-500 text-sm mb-8">
                Explore our comprehensive range of {category.title.toLowerCase()} specifically tailored for the global pharmaceutical market.
              </p>
              <button className="text-xs font-bold text-teal-600 uppercase tracking-widest hover:text-teal-700 transition-colors">
                Explore Details
              </button>
            </div>
          ))}
          {/* Quick Links / Partner focus for 4th card */}
          <div className="group bg-slate-900 rounded-3xl p-10 border border-slate-800 hover:shadow-2xl transition-all duration-500 text-center text-white">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-8 mx-auto">
              <Star size={24} className="text-teal-400" />
            </div>
            <h3 className="text-xl font-bold mb-4 italic">Global Network</h3>
            <p className="text-slate-400 text-sm mb-8">
              Join our trusted network of global partners and access world-class B2B pharmaceutical projects.
            </p>
            <button className="text-xs font-bold text-teal-400 uppercase tracking-widest hover:text-teal-300 transition-colors">
              Become a Partner
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
