import { Link } from "react-router-dom";
import { ShieldCheck, Award, FileCheck, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>Rogvedic</h3>
          <p>
            India's trusted medical tourism platform. We connect international
            patients with world-class hospitals across India, making healthcare
            accessible and affordable.
          </p>
        </div>

        <div className="footer-col">
          <h4>Top Procedures</h4>
          <div style={{ fontSize: '0.88rem', padding: '4px 0', opacity: 0.9 }}>Heart Bypass</div>
          <div style={{ fontSize: '0.88rem', padding: '4px 0', opacity: 0.9 }}>Knee Replacement</div>
          <div style={{ fontSize: '0.88rem', padding: '4px 0', opacity: 0.9 }}>Liver Transplant</div>
          <div style={{ fontSize: '0.88rem', padding: '4px 0', opacity: 0.9 }}>Cancer Treatment</div>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/privacy">Privacy Policy</Link>
        </div>
        <div className="footer-col">
          <h4>Trust & Quality</h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', padding: '4px 0', opacity: 0.9 }}>
            <ShieldCheck size={16} /> JCI Accredited Hospitals
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', padding: '4px 0', opacity: 0.9 }}>
            <Award size={16} /> NABH Certified
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', padding: '4px 0', opacity: 0.9 }}>
            <FileCheck size={16} /> ISO Verified Facilitators
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.88rem', padding: '4px 0', opacity: 0.9 }}>
            <Globe size={16} /> Serving 40+ Countries
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Rogvedic. All rights reserved. | Made in India 🇮🇳
      </div>
    </footer>
  );
}
