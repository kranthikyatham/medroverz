import { BrowserRouter as Router, Routes, Route } from "react-router";
import ScrollToTop from "@/react-app/components/ScrollToTop";
import HomePage from "@/react-app/pages/Home";
import AboutPage from "@/react-app/pages/About";
import ServicesPage from "@/react-app/pages/Services";
import ProductsPage from "@/react-app/pages/Products";
import QualityPage from "@/react-app/pages/Quality";
import ContactPage from "@/react-app/pages/Contact";
import DetailPage from "@/react-app/pages/DetailPage";

// Drug Development Pages
import DrugDevelopmentOverview from "@/react-app/pages/drug-development/Overview";
import SmallMoleculePage from "@/react-app/pages/drug-development/SmallMolecule";
import TechTransferPage from "@/react-app/pages/drug-development/TechTransfer";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/products" element={<ProductsPage />} />
        
        {/* Drug Development Routes */}
        <Route path="/drug-development/overview" element={<DrugDevelopmentOverview />} />
        <Route path="/drug-development/small-molecule" element={<SmallMoleculePage />} />
        <Route path="/drug-development/tech-transfer" element={<TechTransferPage />} />

        <Route path="/quality" element={<QualityPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/:category/:id" element={<DetailPage />} />
      </Routes>
    </Router>
  );
}
