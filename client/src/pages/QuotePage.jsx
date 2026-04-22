import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, Send, CheckCircle2, ShieldCheck, Clock, Users,
  CreditCard, Stethoscope, Plane, FileText, HeartPulse, BadgeCheck
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const procedures = [
  "Heart Bypass Surgery",
  "Knee Replacement",
  "Hip Replacement",
  "Liver Transplant",
  "Kidney Transplant",
  "Cancer Treatment",
  "Spine Surgery",
  "Dental Implants",
  "Cosmetic Surgery",
  "IVF / Fertility Treatment",
  "Eye Surgery (LASIK)",
  "Bariatric Surgery",
  "Neurosurgery",
  "Other",
];

const benefits = [
  { icon: <CreditCard size={24} />, title: "Save up to 80%", desc: "Get world-class treatment at a fraction of the cost compared to the US, UK, or Europe." },
  { icon: <ShieldCheck size={24} />, title: "JCI Accredited Hospitals", desc: "We only partner with internationally accredited, top-tier medical facilities." },
  { icon: <Plane size={24} />, title: "Full Travel Support", desc: "Visa assistance, airport pickup, hotel booking, and local transport — all arranged for you." },
  { icon: <Clock size={24} />, title: "Fast Response", desc: "Receive a detailed, personalized quote within 24 hours of your submission." },
  { icon: <Users size={24} />, title: "Dedicated Coordinator", desc: "A personal care coordinator guides you through your entire medical journey." },
  { icon: <BadgeCheck size={24} />, title: "No Hidden Fees", desc: "Transparent pricing with complete cost breakdowns — no surprises, ever." },
];

const steps = [
  { num: "1", icon: <FileText size={22} />, title: "Submit Your Details", desc: "Fill out the form with your medical condition and preferences." },
  { num: "2", icon: <Stethoscope size={22} />, title: "Doctor Review", desc: "Our medical team reviews your case and matches you with the best hospitals." },
  { num: "3", icon: <HeartPulse size={22} />, title: "Get Your Quote", desc: "Receive a detailed cost estimate with treatment plan within 24 hours." },
];

export default function QuotePage() {
  const [searchParams] = useSearchParams();
  const hospitalName = searchParams.get("hospital") || "";

  const [form, setForm] = useState({
    name: "", email: "", phone: "", country: "",
    procedure: "", message: hospitalName ? `I am interested in treatment at ${hospitalName}. ` : "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (hospitalName) {
      window.scrollTo(0, 0);
    }
  }, [hospitalName]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="quote-page">
      {/* Back link */}
      <div className="quote-back-wrap">
        <Link to="/" className="quote-back-link">
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>

      {/* Hero */}
      <motion.section
        className="quote-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="quote-hero-bg" />
        <div className="quote-hero-content">
          <motion.div className="quote-hero-badge" variants={fadeUp} initial="hidden" animate="visible">
            100% Free • No Obligation
          </motion.div>
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1}>
            Get Your <span>Free Quote</span>
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2}>
            Tell us about the treatment you need and receive a personalized cost
            estimate from India's top hospitals — completely free, within 24 hours.
          </motion.p>
        </div>
      </motion.section>

      {/* How It Works Steps */}
      <motion.section
        className="quote-steps"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {steps.map((s, i) => (
          <motion.div className="quote-step-card" key={i} variants={fadeUp} custom={i}>
            <div className="quote-step-num">{s.num}</div>
            <div className="quote-step-icon">{s.icon}</div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Form + Sidebar */}
      <motion.section
        className="quote-main"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {/* Form */}
        <motion.div className="quote-form-card" variants={fadeUp}>
          <h2><FileText size={22} /> Request Your Free Quote</h2>
          <p className="quote-form-sub">
            All information is kept strictly confidential and protected under international data privacy standards.
          </p>

          {submitted ? (
            <div className="quote-success">
              <div className="quote-success-icon">
                <CheckCircle2 size={56} />
              </div>
              <h3>Quote Request Submitted!</h3>
              <p>
                Thank you, <strong>{form.name || "there"}</strong>! Our medical team is reviewing your
                case. You'll receive a detailed, personalized quote at <strong>{form.email}</strong> within 24 hours.
              </p>
              <div className="quote-success-next">
                <h4>What happens next?</h4>
                <div className="quote-success-steps">
                  <div className="quote-success-step">
                    <span>1</span> Our doctors review your medical details
                  </div>
                  <div className="quote-success-step">
                    <span>2</span> We match you with the best hospitals
                  </div>
                  <div className="quote-success-step">
                    <span>3</span> You receive a detailed cost breakdown via email
                  </div>
                </div>
              </div>
              <button className="quote-reset-btn" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", country: "", procedure: "", message: "" }); }}>
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="quote-form">
              <div className="quote-form-row">
                <div className="quote-field">
                  <label htmlFor="quote-name">Full Name *</label>
                  <input id="quote-name" name="name" type="text" placeholder="John Doe" value={form.name} onChange={handleChange} required />
                </div>
                <div className="quote-field">
                  <label htmlFor="quote-email">Email Address *</label>
                  <input id="quote-email" name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} required />
                </div>
              </div>
              <div className="quote-form-row">
                <div className="quote-field">
                  <label htmlFor="quote-phone">Phone / WhatsApp</label>
                  <input id="quote-phone" name="phone" type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={handleChange} />
                </div>
                <div className="quote-field">
                  <label htmlFor="quote-country">Country</label>
                  <input id="quote-country" name="country" type="text" placeholder="e.g. United States" value={form.country} onChange={handleChange} />
                </div>
              </div>
              <div className="quote-field">
                <label htmlFor="quote-procedure">Procedure / Treatment *</label>
                <select id="quote-procedure" name="procedure" value={form.procedure} onChange={handleChange} required>
                  <option value="">Select a procedure…</option>
                  {procedures.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div className="quote-field">
                <label htmlFor="quote-message">Medical Details / Message</label>
                <textarea
                  id="quote-message"
                  name="message"
                  rows="5"
                  placeholder="Describe your condition, any existing reports, preferred hospitals or cities, travel dates, etc."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>
              <div className="quote-form-footer">
                <button type="submit" className="quote-submit-btn">
                  <Send size={18} /> Get My Free Quote
                </button>
                <p className="quote-form-note">
                  <ShieldCheck size={14} /> Your data is encrypted & HIPAA compliant
                </p>
              </div>
            </form>
          )}
        </motion.div>

        {/* Sidebar */}
        <motion.div className="quote-sidebar" variants={fadeUp} custom={1}>
          <div className="quote-sidebar-card quote-sidebar-card--highlight">
            <h3>Why Patients Choose Rogvedic</h3>
            <div className="quote-trust-stats">
              <div className="quote-trust-stat">
                <strong>15,000+</strong>
                <span>Patients Served</span>
              </div>
              <div className="quote-trust-stat">
                <strong>200+</strong>
                <span>Partner Hospitals</span>
              </div>
              <div className="quote-trust-stat">
                <strong>40+</strong>
                <span>Countries</span>
              </div>
              <div className="quote-trust-stat">
                <strong>98%</strong>
                <span>Satisfaction Rate</span>
              </div>
            </div>
          </div>

          <div className="quote-sidebar-card">
            <h3>🩺 Sample Savings</h3>
            <div className="quote-savings-list">
              <div className="quote-savings-row">
                <span>Heart Bypass</span>
                <div className="quote-savings-prices">
                  <span className="quote-price-us">$123,000</span>
                  <span className="quote-price-in">$5,200</span>
                </div>
              </div>
              <div className="quote-savings-row">
                <span>Knee Replacement</span>
                <div className="quote-savings-prices">
                  <span className="quote-price-us">$50,000</span>
                  <span className="quote-price-in">$4,500</span>
                </div>
              </div>
              <div className="quote-savings-row">
                <span>Liver Transplant</span>
                <div className="quote-savings-prices">
                  <span className="quote-price-us">$300,000</span>
                  <span className="quote-price-in">$32,000</span>
                </div>
              </div>
              <div className="quote-savings-row">
                <span>Dental Implants</span>
                <div className="quote-savings-prices">
                  <span className="quote-price-us">$4,000</span>
                  <span className="quote-price-in">$500</span>
                </div>
              </div>
            </div>
            <div className="quote-savings-legend">
              <span><span className="quote-dot quote-dot--us" /> USA Price</span>
              <span><span className="quote-dot quote-dot--in" /> India Price</span>
            </div>
          </div>

          <div className="quote-sidebar-card">
            <h3>💬 Patient Testimonial</h3>
            <p className="quote-testimonial">
              "Rogvedic made my knee replacement journey so smooth. From getting the quote to flying
              back home after surgery — everything was handled perfectly. I saved over $40,000!"
            </p>
            <div className="quote-testimonial-author">
              <strong>Robert M.</strong>
              <span>Texas, USA • Knee Replacement</span>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* Benefits Grid */}
      <motion.section
        className="quote-benefits"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div className="quote-benefits-header" variants={fadeUp}>
          <span className="quote-tag">Why Choose Us</span>
          <h2>Everything You Need for a Worry-Free Medical Journey</h2>
        </motion.div>
        <div className="quote-benefits-grid">
          {benefits.map((b, i) => (
            <motion.div className="quote-benefit-card" key={i} variants={fadeUp} custom={i}>
              <div className="quote-benefit-icon">{b.icon}</div>
              <h3>{b.title}</h3>
              <p>{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
