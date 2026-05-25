import Layout from "@/react-app/components/Layout";
import {
  Cog,
  FlaskConical,
  Microscope,
  CheckCircle2,
  Settings,
  Zap,
  ShieldCheck,
  Mail,
  Globe
} from "lucide-react";

const mainServices = [
  {
    icon: Cog,
    title: "Pharma Materials & Distribution",
    description: "One of the leading trading and distribution companies in sourcing and supplying high-quality pharmaceutical raw materials. We assist global bio-tech and pharmaceutical communities in discovering life-saving next-generation therapies.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
    features: [
      "Process Development from Inception",
      "Scale-up using Proven Methodologies",
      "Route Scouting & Optimization",
      "Intellectual Property Management",
      "Timely Execution of Business Plans",
    ],
    color: "teal",
  },
  {
    icon: FlaskConical,
    title: "Comprehensive Drug Development",
    description: "Offering an array of specialized drug development services for biotechnology and medical device companies. Our expertise enables enterprises to effectively develop new innovative drugs and ensure a successful entry into the market.",
    image: "https://images.unsplash.com/photo-1579152276506-dd02ef25458a?q=80&w=2070&auto=format&fit=crop",
    features: [
      "Active Pharmaceutical Ingredients (APIs)",
      "New Chemical Entities (NCEs)",
      "Difficult-to-make Generics",
      "Technology Intensive Products",
      "Global Regulatory Compliance",
    ],
    color: "cyan",
  },
  {
    icon: Microscope,
    title: "Innovative Therapy Advancement",
    description: "Guiding the path to international growth by helping manufacturing units achieve their maximum potential. We ensure a smooth tech transfer to production facilities, ensuring transparency, quality, and timely execution.",
    image: "https://images.unsplash.com/photo-1532187875605-1ef6c237f142?q=80&w=2070&auto=format&fit=crop",
    features: [
      "Drug Impurity Standards",
      "Certified Reference Materials",
      "Advanced Intermediates",
      "Analytical Method Development",
      "Comprehensive Documentation",
    ],
    color: "emerald",
  },
];

const technicalExpertise = [
  "Cyanation & Chlorination",
  "Grignard & Organometallics",
  "Halogenation Reactions",
  "High-Pressure Hydrogenation",
  "Biocatalysis & Fermentation",
  "Fluorination & Nitration",
  "Friedel-Crafts Alkylation",
  "Suzuki & Cross-Coupling",
  "Vapour Phase Reactions",
  "Cryogenic Reactions (-78°C)",
  "Hazardous Reagent Handling",
  "Boron & Fluorine Chemistry",
];

export default function Services() {
  return (
    <Layout>
      {/* ... (Hero section remains) */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 py-12 lg:py-20 overflow-hidden text-white min-h-[40vh]">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1579154235602-3c759d659a3b?q=80&w=2070&auto=format&fit=crop')] opacity-15 bg-cover bg-center mix-blend-multiply" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content Side */}
            <div className="text-left animate-in fade-in slide-in-from-left-8 duration-1000">
              <h1 className="text-4xl sm:text-6xl font-bold leading-tight mb-8">
                Unrivaled{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
                  Outsourcing Experience
                </span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed max-w-2xl font-medium">
                Simplifying the outsourcing experience with exceptional customer service,
                ensuring transparency, accountability, and reliability in every project.
              </p>
            </div>

            {/* Image Side */}
            <div className="hidden lg:block relative group animate-in fade-in zoom-in-95 duration-1000">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 to-cyan-500/30 rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 aspect-[4/3]">
                <img
                  src="/assets/images/situational/services_hero_situational.png"
                  alt="Outsourcing Excellence"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Services Grid with Images */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {mainServices.map((service) => (
              <div key={service.title} className="group flex flex-col rounded-[2.5rem] border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-2xl hover:border-teal-100 transition-all duration-500 overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <div className={`absolute bottom-6 left-6 w-14 h-14 rounded-2xl bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/20 group-hover:scale-110 transition-transform`}>
                    <service.icon size={28} className="text-white" />
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                  <p className="text-slate-600 mb-8 leading-relaxed flex-grow">{service.description}</p>
                  <ul className="space-y-4">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                        <CheckCircle2 size={18} className="text-teal-600 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Synthesis Section - High Impact */}
      <section className="py-12 lg:py-16 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 border border-teal-500/30 text-teal-300 text-xs font-bold uppercase tracking-widest mb-6">
                <Zap size={14} />
                Specialized Expertise
              </div>
              <h2 className="text-3xl sm:text-5xl font-bold mb-8 leading-tight">
                Bespoke Custom Synthesis
              </h2>
              <p className="text-lg text-slate-300 mb-10 leading-relaxed">
                If the compound you require is not in our catalogue or is not commercially available,
                our scientists are ready to perform a timely and efficient Custom Synthesis.
                Our capacity spans from **milligrams to kilograms**, utilizing our latest methods or
                your specific methodology.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {technicalExpertise.map((skill) => (
                  <div key={skill} className="flex items-center gap-3 bg-white/5 border border-white/10 p-3 rounded-xl hover:bg-white/10 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-teal-400" />
                    <span className="text-sm font-medium">{skill}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-teal-500/10 border border-teal-500/20 rounded-2xl flex items-start gap-4">
                <ShieldCheck className="text-teal-400 flex-shrink-0" />
                <p className="text-sm text-slate-300">
                  We possess specialized infrastructure to handle hazardous reagents and high-pressure/cryogenic reactions safely and efficiently.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-full flex items-center justify-center p-12">
                <div className="w-full h-full bg-slate-800 rounded-full border border-white/10 shadow-3xl p-10 flex flex-col justify-center text-center">
                  <Mail className="w-16 h-16 text-teal-400 mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Inquire Now</h3>
                  <p className="text-slate-400 mb-8">Ready to discuss your custom synthesis requirements?</p>
                  <a href="mailto:contact@medroverz.com" className="bg-teal-500 hover:bg-teal-400 text-white font-bold py-4 px-8 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-teal-500/20">
                    Contact Our Scientists
                  </a>
                </div>
              </div>
              {/* Floating Decorative Elements */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/20 rounded-full blur-2xl animate-pulse" />
              <div className="absolute bottom-10 left-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* Global Partnership Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Globe className="w-12 h-12 text-teal-600 mx-auto mb-6" />
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">A Trusted Global Network Partner</h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto">
              We connect world-class manufacturers and laboratories with global pharmaceutical projects
              through a streamlined, transparent partnership model.
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6 text-center mb-16">
            {[
              { title: "Submit Details", icon: CheckCircle2, desc: "Manufacturer/Lab submits qualifications." },
              { title: "Review & Approval", icon: Settings, desc: "Rigorous quality and compliance vetting." },
              { title: "Atoms Integration", icon: Zap, desc: "Integrated into our unified Atoms platform." },
              { title: "Receive Projects", icon: Mail, desc: "Access to high-value global B2B projects." },
              { title: "Deliver Quality", icon: ShieldCheck, desc: "Manufacture and deliver as per standards." },
              { title: "Prompt Payment", icon: CheckCircle2, desc: "Reliable and fast financial settlements." },
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-teal-50 border border-teal-100 flex items-center justify-center mb-4 text-teal-600">
                  <step.icon size={20} />
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-2">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-tight">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto text-center border-t pt-16">
            <div className="flex flex-wrap justify-center gap-4">
              <span className="px-6 py-2 bg-slate-100 text-slate-700 rounded-full font-semibold text-sm">Transparency</span>
              <span className="px-6 py-2 bg-slate-100 text-slate-700 rounded-full font-semibold text-sm">Accountability</span>
              <span className="px-6 py-2 bg-slate-100 text-slate-700 rounded-full font-semibold text-sm">Reliability</span>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
