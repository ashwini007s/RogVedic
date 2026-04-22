import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function GenericPage() {
  const { pathname } = useLocation();

  let title = "Page Not Found";
  let content = "The page you are looking for doesn't exist.";

  if (pathname === "/about") {
    title = "About Rogvedic";
    content = "Rogvedic is India's premier medical tourism platform, dedicated to connecting global patients with world-class, affordable healthcare in top Indian facilities. We ensure the highest standards of safety, care, and comfort for your medical journey.";
  } else if (pathname === "/how-it-works") {
    title = "How It Works";
    content = "1. Search for your required procedure or specialist.\n2. Compare transparent costs and clinic accreditations.\n3. Get a free quote from our care team.\n4. We arrange your visa, travel, accommodation, and hospital stay seamlessly.";
  } else if (pathname === "/contact") {
    title = "Contact Us";
    content = "Need assistance? Our care team is available 24/7.\nEmail: support@rogvedicmedical.com\nPhone: +91 800-ROG-VEDA\nAddress: Healthcare Tech Park, Bangalore, India.";
  } else if (pathname === "/privacy") {
    title = "Privacy Policy";
    content = "We take your privacy seriously. All medical records and personal data are encrypted and handled in strict compliance with international medical data protection standards (HIPAA and GDPR equivalents).";
  }

  return (
    <div className="generic-page" style={{ maxWidth: 800, margin: "6rem auto", padding: "0 2rem", minHeight: "50vh" }}>
      <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "var(--primary-600)", fontWeight: 600, marginBottom: "2rem", textDecoration: "none" }}>
        <ArrowLeft size={18} /> Back to Search
      </Link>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1.5rem", color: "var(--text)" }}>{title}</h1>
        <div style={{ fontSize: "1.1rem", color: "var(--text-secondary)", lineHeight: 1.8, whiteSpace: "pre-line" }}>
          {content}
        </div>
      </motion.div>
    </div>
  );
}
