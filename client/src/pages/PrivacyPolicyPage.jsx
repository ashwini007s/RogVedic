import { motion } from "framer-motion";
import {
  ArrowLeft, ShieldCheck, Lock, Eye, Database, Globe, UserCheck,
  FileText, Mail, AlertTriangle, RefreshCw, Scale
} from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const highlights = [
  { icon: <Lock size={24} />, title: "256-bit Encryption", desc: "All data is encrypted in transit and at rest using industry-standard AES-256 encryption." },
  { icon: <ShieldCheck size={24} />, title: "HIPAA Compliant", desc: "We follow HIPAA guidelines for the handling and storage of medical information." },
  { icon: <Globe size={24} />, title: "GDPR Ready", desc: "Full compliance with GDPR for patients from the European Union and beyond." },
  { icon: <UserCheck size={24} />, title: "Your Control", desc: "You can access, modify, or delete your personal data at any time." },
];

const sections = [
  {
    id: "info-collect",
    icon: <Database size={22} />,
    title: "1. Information We Collect",
    content: [
      {
        subtitle: "Personal Information",
        text: "When you use our platform, we may collect your name, email address, phone number, country of residence, and other contact details you provide through our forms.",
      },
      {
        subtitle: "Medical Information",
        text: "To provide accurate treatment quotes and hospital recommendations, we collect medical details you share with us, including medical history, diagnostic reports, treatment preferences, and related health information.",
      },
      {
        subtitle: "Usage Data",
        text: "We automatically collect information about how you interact with our website, including pages visited, time spent, browser type, device information, and IP address. This data is anonymized and used to improve our services.",
      },
    ],
  },
  {
    id: "info-use",
    icon: <Eye size={22} />,
    title: "2. How We Use Your Information",
    content: [
      {
        subtitle: null,
        text: "We use your information for the following purposes:",
        list: [
          "Processing your treatment quote requests and connecting you with appropriate hospitals",
          "Coordinating your medical travel logistics including visa assistance, accommodation, and transport",
          "Communicating with you about your inquiries, treatment plans, and appointments",
          "Sending relevant healthcare information and service updates (with your consent)",
          "Improving our platform, services, and user experience through anonymized analytics",
          "Complying with legal and regulatory requirements",
        ],
      },
    ],
  },
  {
    id: "info-share",
    icon: <UserCheck size={22} />,
    title: "3. Information Sharing & Disclosure",
    content: [
      {
        subtitle: "Partner Hospitals",
        text: "We share your medical information only with hospitals and doctors you have expressed interest in, solely for the purpose of preparing your treatment plan and cost estimate. This is done with your explicit consent.",
      },
      {
        subtitle: "Service Providers",
        text: "We work with trusted third-party service providers for travel arrangements, communication tools, and payment processing. These providers are bound by strict confidentiality agreements and may only use your data to perform services on our behalf.",
      },
      {
        subtitle: "We Never Sell Your Data",
        text: "Under no circumstances do we sell, rent, or trade your personal or medical information to third parties for marketing or any other purpose.",
      },
    ],
  },
  {
    id: "data-security",
    icon: <Lock size={22} />,
    title: "4. Data Security",
    content: [
      {
        subtitle: null,
        text: "We implement robust security measures to protect your data:",
        list: [
          "AES-256 encryption for all data at rest and TLS 1.3 for data in transit",
          "Role-based access controls ensuring only authorized personnel can access sensitive data",
          "Regular security audits and penetration testing by independent security firms",
          "Secure data centers with SOC 2 Type II compliance",
          "Automatic session timeouts and multi-factor authentication for staff access",
          "Incident response protocols with 24-hour notification commitments",
        ],
      },
    ],
  },
  {
    id: "data-retention",
    icon: <RefreshCw size={22} />,
    title: "5. Data Retention",
    content: [
      {
        subtitle: null,
        text: "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy. Specifically:",
        list: [
          "Active patient records are retained for the duration of your engagement plus 7 years as required by medical record-keeping regulations",
          "Quote request data is retained for 2 years to enable follow-up and re-engagement",
          "Website usage analytics data is anonymized and aggregated after 90 days",
          "You may request deletion of your data at any time, subject to legal retention requirements",
        ],
      },
    ],
  },
  {
    id: "your-rights",
    icon: <Scale size={22} />,
    title: "6. Your Rights",
    content: [
      {
        subtitle: null,
        text: "Depending on your location, you may have the following rights regarding your personal data:",
        list: [
          "Right to Access — Request a copy of all personal data we hold about you",
          "Right to Rectification — Request correction of any inaccurate or incomplete data",
          "Right to Erasure — Request deletion of your personal data ('right to be forgotten')",
          "Right to Restrict Processing — Limit how we use your data in certain circumstances",
          "Right to Data Portability — Receive your data in a structured, machine-readable format",
          "Right to Object — Object to processing of your data for specific purposes",
          "Right to Withdraw Consent — Withdraw previously given consent at any time",
        ],
      },
      {
        subtitle: null,
        text: "To exercise any of these rights, please contact our Data Protection Officer at privacy@rogvedicmedical.com. We will respond to your request within 30 days.",
      },
    ],
  },
  {
    id: "cookies",
    icon: <FileText size={22} />,
    title: "7. Cookies & Tracking",
    content: [
      {
        subtitle: "Essential Cookies",
        text: "These cookies are necessary for the website to function properly. They include session cookies for navigation and security tokens. These cannot be disabled.",
      },
      {
        subtitle: "Analytics Cookies",
        text: "We use anonymized analytics to understand how visitors interact with our website. This helps us improve user experience. You can opt out of analytics tracking through your browser settings.",
      },
      {
        subtitle: "No Advertising Cookies",
        text: "We do not use any advertising or third-party tracking cookies. Your browsing data is never shared with advertising networks.",
      },
    ],
  },
  {
    id: "changes",
    icon: <AlertTriangle size={22} />,
    title: "8. Changes to This Policy",
    content: [
      {
        subtitle: null,
        text: "We may update this Privacy Policy from time to time to reflect changes in our practices, technology, or legal requirements. When we make material changes, we will notify you via email (if you have an account) and prominently display a notice on our website. The 'Last Updated' date at the top of this page indicates when the latest revision was made. We encourage you to review this policy periodically.",
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="privacy-page">
      {/* Back */}
      <div className="privacy-back-wrap">
        <Link to="/" className="privacy-back-link">
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>

      {/* Hero */}
      <motion.section
        className="privacy-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="privacy-hero-bg" />
        <div className="privacy-hero-content">
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible">
            Privacy <span>Policy</span>
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={1}>
            Your privacy and the security of your medical data are our highest
            priorities. This policy explains how we collect, use, and protect your information.
          </motion.p>
          <motion.div className="privacy-updated" variants={fadeUp} initial="hidden" animate="visible" custom={2}>
            Last Updated: April 15, 2026
          </motion.div>
        </div>
      </motion.section>

      {/* Highlights */}
      <motion.section
        className="privacy-highlights"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {highlights.map((h, i) => (
          <motion.div className="privacy-highlight-card" key={i} variants={fadeUp} custom={i}>
            <div className="privacy-highlight-icon">{h.icon}</div>
            <h3>{h.title}</h3>
            <p>{h.desc}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Table of Contents */}
      <motion.div
        className="privacy-toc"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div className="privacy-toc-card" variants={fadeUp}>
          <h3>Table of Contents</h3>
          <div className="privacy-toc-list">
            {sections.map((s, i) => (
              <a href={`#${s.id}`} key={i} className="privacy-toc-link">
                {s.title}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Policy Sections */}
      <motion.section
        className="privacy-content"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
      >
        {sections.map((s, i) => (
          <motion.div className="privacy-block" key={i} id={s.id} variants={fadeUp} custom={i * 0.5}>
            <div className="privacy-block-header">
              <div className="privacy-block-icon">{s.icon}</div>
              <h2>{s.title}</h2>
            </div>
            {s.content.map((c, j) => (
              <div className="privacy-block-body" key={j}>
                {c.subtitle && <h3>{c.subtitle}</h3>}
                <p>{c.text}</p>
                {c.list && (
                  <ul className="privacy-list">
                    {c.list.map((item, k) => (
                      <li key={k}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </motion.div>
        ))}
      </motion.section>

      {/* Contact for Privacy */}
      <motion.section
        className="privacy-contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div className="privacy-contact-inner" variants={fadeUp}>
          <Mail size={32} />
          <h2>Questions About Your Privacy?</h2>
          <p>
            If you have any questions, concerns, or requests regarding your personal
            data or this privacy policy, please don't hesitate to reach out.
          </p>
          <div className="privacy-contact-details">
            <div className="privacy-contact-item">
              <strong>Data Protection Officer</strong>
              <span>privacy@rogvedicmedical.com</span>
            </div>
            <div className="privacy-contact-item">
              <strong>General Inquiries</strong>
              <span>support@rogvedicmedical.com</span>
            </div>
            <div className="privacy-contact-item">
              <strong>Mailing Address</strong>
              <span>Healthcare Tech Park, Bangalore, Karnataka, India</span>
            </div>
          </div>
          <Link to="/contact" className="privacy-contact-btn">
            Contact Us <ArrowLeft size={16} style={{ transform: "rotate(180deg)" }} />
          </Link>
        </motion.div>
      </motion.section>
    </div>
  );
}
