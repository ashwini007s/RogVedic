import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CurrencyProvider } from "./context/CurrencyContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import HospitalDetail from "./pages/HospitalDetail";
import GenericPage from "./pages/GenericPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import QuotePage from "./pages/QuotePage";
import HowItWorksPage from "./pages/HowItWorksPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import DoctorDetail from "./pages/DoctorDetail";
import ScrollToTop from "./components/ScrollToTop";
import "./index.css";

function App() {
  return (
    <CurrencyProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/hospital/:id" element={<HospitalDetail />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/get-quote" element={<QuotePage />} />
          <Route path="/doctor/:name" element={<DoctorDetail />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </CurrencyProvider>
  );
}

export default App;
