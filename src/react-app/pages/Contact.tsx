import { useState } from "react";
import Layout from "@/react-app/components/Layout";
import {
  Mail,
  MapPin,
  Send,
  Clock,
  Building2,
  CheckCircle2
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    primary: "info@medroverz.com",
    secondary: "sales@medroverz.com",
  },
  {
    icon: Building2,
    title: "Company Status",
    primary: "Registered / Active",
    secondary: "Incorporated Feb 4, 2024",
  },
  {
    icon: MapPin,
    title: "Registered Office",
    primary: "Plot No-16, Dammaiguda",
    secondary: "Hyderabad, TS 500083",
  },
  {
    icon: Clock,
    title: "Business Hours",
    primary: "Mon - Fri: 9:00 AM - 6:00 PM",
    secondary: "Sat: 10:00 AM - 2:00 PM",
  },
];

const inquiryTypes = [
  "General Inquiry",
  "Product Information",
  "Custom Synthesis Request",
  "Partnership Opportunity",
  "Technical Support",
  "Other",
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    inquiryType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission would be handled here
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Layout>
      <section className="relative bg-slate-50 py-16 lg:py-24 overflow-hidden flex items-center justify-center border-b border-slate-100">
        {/* Heavenly Contact Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop')] bg-cover opacity-10 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-50/80 via-white/40 to-white" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content Side */}
            <div className="text-left animate-in fade-in slide-in-from-left-8 duration-1000">
              <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 leading-tight mb-8 tracking-tight">
                Let's Start a <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600">Conversation Together.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed font-medium max-w-2xl">
                Have a question or want to discuss your pharmaceutical requirements?
                We're here to help. Reach out and our team will get back to you promptly.
              </p>
            </div>

            {/* Image Side */}
            <div className="hidden lg:block relative group animate-in fade-in zoom-in-95 duration-1000">
              <div className="absolute -inset-4 bg-gradient-to-r from-teal-500/10 to-emerald-500/20 rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-60" />
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-200 aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1557425955-df376b5903c8?q=80&w=2070&auto=format&fit=crop"
                  alt="Contact Medroverz"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info) => (
              <div
                key={info.title}
                className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-6 border border-border hover:border-teal-200 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-lg bg-teal-100 flex items-center justify-center mb-4">
                  <info.icon size={22} className="text-teal-600" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                <p className="text-sm text-muted-foreground">{info.primary}</p>
                <p className="text-sm text-muted-foreground">{info.secondary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <div className="inline-flex items-center gap-4 mb-8">
                <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-teal-500" />
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-4">
                  <span className="p-2.5 bg-teal-50 rounded-xl border border-teal-100 shadow-sm"><Send className="text-teal-600" size={24} /></span>
                  Send Us a Message
                </h2>
              </div>

              {submitted ? (
                <div className="bg-teal-50 border border-teal-200 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-teal-100 flex items-center justify-center mb-4">
                    <CheckCircle2 size={32} className="text-teal-600" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Thank you for reaching out. Our team will review your message
                    and get back to you within 24-48 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        company: "",
                        phone: "",
                        inquiryType: "",
                        message: "",
                      });
                    }}
                    className="text-teal-600 font-medium hover:underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                        placeholder="you@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Company
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                        placeholder="Your company"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Inquiry Type *
                    </label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                    >
                      <option value="">Select inquiry type</option>
                      {inquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-teal-600 text-white rounded-lg font-semibold shadow-lg hover:bg-teal-700 hover:-translate-y-0.5 transition-all"
                  >
                    Send Message
                    <Send size={18} />
                  </button>
                </form>
              )}
            </div>

            {/* Info Panel */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl p-8 text-white">
                <div className="flex flex-col gap-2 mb-6">
                  <div className="font-extrabold text-2xl text-white tracking-tight uppercase">
                    Medroverz
                  </div>
                  <div className="h-1 w-12 bg-teal-400 rounded-full" />
                </div>
                <div className="text-teal-100 text-[10px] tracking-widest uppercase font-bold px-1 border-l-2 border-teal-400/50">Healthcare Services</div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 flex-shrink-0" />
                  <div className="text-sm leading-relaxed">
                    <p>Plot No-16, Dammaiguda Nagaram,</p>
                    <p className="text-teal-50">KV Rangareddy, Hyderabad,</p>
                    <p className="text-teal-50">Telangana, 500083, India</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="flex-shrink-0" />
                  <p className="text-sm">info@medroverz.com</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0 text-teal-200" />
                  <div className="text-sm">
                    <p>Registered / Active</p>
                    <p className="text-teal-100 text-xs">Healthcare Services</p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 border border-border">
                <h3 className="font-bold text-lg text-foreground mb-4">
                  Why Partner With Us?
                </h3>
                <ul className="space-y-3">
                  {[
                    "Quality-driven pharmaceutical solutions",
                    "Experienced R&D and manufacturing teams",
                    "Global regulatory compliance",
                    "Responsive customer support",
                    "Competitive pricing and timelines",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-teal-600 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                <h3 className="font-semibold text-amber-800 mb-2">
                  Response Time
                </h3>
                <p className="text-sm text-amber-700">
                  We typically respond to inquiries within 24-48 business hours.
                  For urgent matters, please call us directly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout >
  );
}
