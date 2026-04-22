import { motion } from "framer-motion";
import {
  ArrowLeft, Search, FileText, Stethoscope, Plane, Building2,
  HeartPulse, ShieldCheck, MessageSquare, CheckCircle2, ArrowRight,
  Clock, Users, CreditCard, Globe, BadgeCheck, Phone
} from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const journeySteps = [
  {
    num: "01",
    icon: <Search size={28} />,
    title: "Search & Explore",
    desc: "Browse India's top hospitals by procedure, city, or specialty. Compare costs, success rates, and accreditations — all in one place.",
    detail: "Our database covers 200+ verified hospitals across 15+ Indian cities, with real-time pricing for 50+ medical procedures.",
    color: "var(--primary-600)",
  },
  {
    num: "02",
    icon: <FileText size={28} />,
    title: "Request a Free Quote",
    desc: "Submit your medical details and receive a personalized cost estimate within 24 hours — completely free, no obligation.",
    detail: "Our medical team reviews your reports, identifies the best-fit hospitals, and sends you a detailed treatment plan with transparent pricing.",
    color: "var(--accent)",
  },
  {
    num: "03",
    icon: <MessageSquare size={28} />,
    title: "Consult with Experts",
    desc: "Connect with specialists via video call or chat. Get second opinions, ask questions, and finalize your treatment plan.",
    detail: "We coordinate consultations with 500+ expert doctors across every major specialty, available in multiple languages.",
    color: "var(--info)",
  },
  {
    num: "04",
    icon: <Plane size={28} />,
    title: "Travel Arrangements",
    desc: "We handle your medical visa, flight booking, airport pickup, and hotel accommodation — you just pack your bags.",
    detail: "Our travel desk partners with major airlines and hotels near hospitals for discounted rates exclusive to Rogvedic patients.",
    color: "var(--success)",
  },
  {
    num: "05",
    icon: <Building2 size={28} />,
    title: "Hospital Treatment",
    desc: "Arrive at a world-class, JCI-accredited hospital with your dedicated care coordinator by your side throughout the process.",
    detail: "From admission to discharge, a personal coordinator handles everything — language support, dietary needs, family accommodation, and daily updates.",
    color: "var(--primary-700)",
  },
  {
    num: "06",
    icon: <HeartPulse size={28} />,
    title: "Recovery & Follow-up",
    desc: "Post-treatment recovery support, progress monitoring, and free follow-up consultations for up to 12 months after you return home.",
    detail: "Our aftercare team checks in regularly, coordinates with your local doctors, and ensures your recovery stays on track.",
    color: "var(--danger)",
  },
];

const whyUs = [
  { icon: <ShieldCheck size={22} />, title: "JCI & NABH Accredited", desc: "Only internationally verified hospitals make it to our platform." },
  { icon: <CreditCard size={22} />, title: "Save up to 80%", desc: "World-class treatment at a fraction of Western healthcare costs." },
  { icon: <Clock size={22} />, title: "24-Hour Quotes", desc: "Get a detailed cost estimate within 24 hours of your inquiry." },
  { icon: <Users size={22} />, title: "Personal Coordinator", desc: "A dedicated care manager guides you from start to finish." },
  { icon: <Globe size={22} />, title: "40+ Countries Served", desc: "Trusted by 15,000+ patients from around the world." },
  { icon: <BadgeCheck size={22} />, title: "Zero Hidden Costs", desc: "Complete transparency — the price we quote is the price you pay." },
];

const faqs = [
  { q: "Is the quote really free?", a: "Yes, 100%. Getting a treatment estimate from Rogvedic is completely free with zero obligation. You only pay for the treatment if you decide to proceed." },
  { q: "How long does the entire process take?", a: "From your first inquiry to arriving in India, it typically takes 2–4 weeks. Emergency cases can be fast-tracked within 5–7 days." },
  { q: "What if I need to cancel or reschedule?", a: "We understand plans change. Our team will help you reschedule at no extra cost. Cancellation policies vary by hospital but are always communicated upfront." },
  { q: "Do I need a medical visa?", a: "Yes, most international patients need a medical visa for treatment in India. We handle the entire application process for you, including the required invitation letter from the hospital." },
  { q: "Can a family member travel with me?", a: "Absolutely! We arrange accommodation for companions, and most hospitals allow one attendant to stay with the patient during the hospital stay." },
];

export default function HowItWorksPage() {
  return (
    <div className="hiw-page">
      {/* Back */}
      <div className="hiw-back-wrap">
        <Link to="/" className="hiw-back-link">
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>

      {/* Hero */}
      <motion.section
        className="hiw-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="hiw-hero-bg" />
        <div className="hiw-hero-content">
          <motion.div className="hiw-hero-badge" variants={fadeUp} initial="hidden" animate="visible">
            Simple • Transparent • Trusted
          </motion.div>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1}>
            How <span>Rogvedic</span> Works
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2}>
            Your complete medical tourism journey — from the first search to full
            recovery — in 6 simple steps. We handle the complexity so you can
            focus on getting better.
          </motion.p>
        </div>
      </motion.section>

      {/* Journey Steps */}
      <motion.section
        className="hiw-journey"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="hiw-journey-line" />
        {journeySteps.map((step, i) => (
          <motion.div
            className={`hiw-step ${i % 2 !== 0 ? "hiw-step--right" : ""}`}
            key={i}
            variants={fadeUp}
            custom={i}
          >
            <div className="hiw-step-connector">
              <div className="hiw-step-dot" style={{ background: step.color }}>{step.num}</div>
            </div>
            <div className="hiw-step-card">
              <div className="hiw-step-icon" style={{ color: step.color, background: `${step.color}12` }}>
                {step.icon}
              </div>
              <div className="hiw-step-body">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <div className="hiw-step-detail">
                  <CheckCircle2 size={14} /> {step.detail}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.section>

      {/* Why Choose Us */}
      <motion.section
        className="hiw-section hiw-section--alt"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div className="hiw-section-header" variants={fadeUp}>
          <span className="hiw-tag">Why Rogvedic</span>
          <h2>Built for Your Peace of Mind</h2>
          <p>Every aspect of our service is designed to make your medical journey safe, affordable, and stress-free.</p>
        </motion.div>
        <div className="hiw-why-grid">
          {whyUs.map((w, i) => (
            <motion.div className="hiw-why-card" key={i} variants={fadeUp} custom={i}>
              <div className="hiw-why-icon">{w.icon}</div>
              <h3>{w.title}</h3>
              <p>{w.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section
        className="hiw-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div className="hiw-section-header" variants={fadeUp}>
          <span className="hiw-tag">FAQ</span>
          <h2>Common Questions</h2>
        </motion.div>
        <div className="hiw-faq-list">
          {faqs.map((f, i) => (
            <motion.details className="hiw-faq-item" key={i} variants={fadeUp} custom={i}>
              <summary className="hiw-faq-q">{f.q}</summary>
              <div className="hiw-faq-a">{f.a}</div>
            </motion.details>
          ))}
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        className="hiw-cta"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div className="hiw-cta-inner" variants={fadeUp}>
          <h2>Ready to Begin Your Journey?</h2>
          <p>Get a free, no-obligation quote from India's top hospitals and start your path to world-class healthcare today.</p>
          <div className="hiw-cta-btns">
            <Link to="/get-quote" className="hiw-cta-btn hiw-cta-btn--primary">
              Get Free Quote <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="hiw-cta-btn hiw-cta-btn--outline">
              <Phone size={18} /> Talk to Our Team
            </Link>
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}
