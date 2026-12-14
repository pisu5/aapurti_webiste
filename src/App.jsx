
import "./App.css";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import NewsletterSubscribe from "./components/FormNewsLetter";
import About from "./components/AboutUs";

// Pages
import Featured from "./pages/Featured";
import ServicesHome from "./pages/ServicesHome";
import HomePage from "./pages/HomePage";
import Careers from "./pages/Careers";
import CropSurveyService from "./pages/CropSurveys";
import CropCuttingExperiment from "./pages/CCEService";
import Blogs from "./pages/Blogs";
import BusinessTillDate from "./pages/Business";
import CropHealthMonitoring from "./pages/CHM";
import QC from "./pages/QC";
import PrivacyPolicy from "./pages/PrivacyPolicy";

// Layouts
import ServicesLayout from "./layouts/Servicelayout";

// Maintenance
import MaintenancePage from "./pages/MaintenancePage";

function App() {
  return (
    <Routes>
      {/* Publicly accessible Privacy Policy page */}
      <Route path="/privacy" element={<PrivacyPolicy />} />

      {/* 
        All other routes display the Maintenance Page.

        Original website routes are temporarily disabled:

        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Featured />} />
        <Route path="/newsletter" element={<NewsletterSubscribe />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/blogs" element={<Blogs />} />

        <Route path="/services" element={<ServicesLayout />}>
          <Route index element={<ServicesHome />} />
          <Route path="crop-surveys" element={<CropSurveyService />} />
          <Route path="cce" element={<CropCuttingExperiment />} />
          <Route path="pmfby-qc" element={<QC />} />
          <Route path="crop-health" element={<CropHealthMonitoring />} />
        </Route>

        <Route path="/business" element={<BusinessTillDate />} />
      */}

      {/* Default route: Maintenance Page */}
      <Route path="*" element={<MaintenancePage />} />
    </Routes>
  );
}

export default App;
