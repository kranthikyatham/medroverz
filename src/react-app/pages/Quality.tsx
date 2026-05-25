import Layout from "@/react-app/components/Layout";
import { Link } from "react-router";
import {
  Shield,
  FileCheck,
  CheckCircle2,
  ArrowRight,
  ClipboardCheck,
  BadgeCheck,
  Building2,
  Globe2,
  Lock,
  Target,
  Microscope
} from "lucide-react";

const qualityPrinciples = [
  {
    icon: Shield,
    title: "Quality-First Culture",
    description: "Quality is embedded in every aspect of our operations. From raw material sourcing to final product release, we maintain rigorous standards at every step.",
  },
  {
    icon: FileCheck,
    title: "Regulatory Compliance",
    description: "We meet and exceed international regulatory requirements including FDA, EMA, WHO, and other global health authority guidelines.",
  },
  {
    icon: BadgeCheck,
    title: "Continuous Improvement",
    description: "Our quality management system drives continuous improvement through regular audits, CAPA processes, and employee training programs.",
  },
  {
    icon: Lock,
    title: "Data Integrity",
    description: "ALCOA+ principles are fundamental to our operations, ensuring complete traceability and reliability of all quality data.",
  },
];

const certifications = [
  { name: "GMP", full: "Good Manufacturing Practice", desc: "cGMP compliant facilities" },
  { name: "ISO 9001", full: "Quality Management", desc: "Certified quality systems" },
  { name: "ISO 14001", full: "Environmental Management", desc: "Environmental responsibility" },
  { name: "WHO", full: "WHO Prequalification", desc: "Global quality standards" },
];

const qcCapabilities = [
  "HPLC/UPLC Analysis",
  "GC & GC-MS Testing",
  "ICP-OES/ICP-MS",
  "Karl Fischer Titration",
  "Dissolution Testing",
  "Particle Size Analysis",
  "Melting Point Determination",
  "Optical Rotation",
  "Residual Solvents",
  "Heavy Metals Testing",
  "Microbial Testing",
  "Endotoxin Testing",
];

export default function Quality() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 via-teal-50/30 to-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute top-20 -left-32 w-96 h-96 bg-teal-200/40 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-0 w-80 h-80 bg-cyan-200/30 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content Side */}
            <div className="text-left animate-in fade-in slide-in-from-left-8 duration-1000">
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-6">
                Committed to{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">
                  Excellence in Quality
                </span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl font-medium">
                Quality is not just a department — it's our culture. Every product we deliver
                meets the highest international standards for safety and efficacy.
              </p>
            </div>

            {/* Image Side */}
            <div className="hidden lg:block relative group animate-in fade-in zoom-in-95 duration-1000">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-teal-100 aspect-[4/3]">
                <img
                  src="/assets/images/situational/quality_hero_situational.png"
                  alt="Quality Excellence"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Principles */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-teal-600">Our Quality Philosophy</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Building trust through uncompromising commitment to quality standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {qualityPrinciples.map((principle) => (
              <div
                key={principle.title}
                className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 lg:p-8 border border-border hover:border-teal-200 hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mb-5 shadow-lg">
                  <principle.icon size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {principle.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-10 lg:py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Certifications & Compliance
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Recognized quality standards ensuring global compliance
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all text-center"
              >
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center mb-4 shadow-lg">
                  <span className="text-xl font-bold text-white">{cert.name.split(" ")[0]}</span>
                </div>
                <h3 className="font-bold text-lg mb-1">{cert.name}</h3>
                <p className="text-sm text-teal-300 mb-2">{cert.full}</p>
                <p className="text-xs text-slate-400">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QC Capabilities */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-sm font-medium mb-4">
                <Microscope size={14} />
                Quality Control
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-teal-600">State-of-the-Art QC Laboratory</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our quality control laboratory is equipped with advanced analytical
                instruments to ensure comprehensive testing and characterization of
                all products.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                All testing is performed by qualified analysts following validated
                methods and standard operating procedures. Every batch is thoroughly
                tested before release.
              </p>

              <div className="flex flex-wrap gap-4">
                {[
                  { icon: ClipboardCheck, label: "Validated Methods" },
                  { icon: Target, label: "Accurate Results" },
                  { icon: Globe2, label: "Global Standards" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 px-4 py-2 bg-teal-50 rounded-lg">
                    <item.icon size={18} className="text-teal-600" />
                    <span className="text-sm font-medium text-teal-700">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* QC Capabilities Grid */}
            <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-6 lg:p-8 border border-teal-100">
              <h3 className="font-bold text-lg text-foreground mb-6">
                Analytical Capabilities
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {qcCapabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-teal-600 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted Partner */}
      <section className="py-10 lg:py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 lg:p-12 border border-border shadow-lg">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mb-6 shadow-lg">
                  <Building2 size={28} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-teal-600">Your Trusted Pharma Partner</span>
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  MEDROVERZ has built its reputation on delivering consistent quality
                  and reliability. Our partners trust us because we never compromise
                  on quality standards.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "100%", label: "Batch Success Rate" },
                  { value: "0", label: "Major Quality Incidents" },
                  { value: "50+", label: "Successful Audits" },
                  { value: "24/7", label: "Quality Support" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-teal-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-teal-700">{stat.value}</div>
                    <div className="text-xs text-teal-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Experience Quality Excellence
          </h2>
          <p className="text-lg text-teal-100 mb-8 max-w-2xl mx-auto">
            Partner with MEDROVERZ for pharmaceutical products you can trust.
            Contact us to learn more about our quality standards.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-teal-700 rounded-xl font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            Contact Us
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
