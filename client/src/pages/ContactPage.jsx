import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, Mail, Phone, MapPin, Clock, Send,
  MessageSquare, Globe, Headphones, CheckCircle2
} from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const contactCards = [
  {
    icon: <Mail size={24} />,
    title: "Email Us",
    detail: "support@rogvedicmedical.com",
    sub: "We reply within 2 hours",
  },
  {
    icon: <Phone size={24} />,
    title: "Call Us",
    detail: "+91 800-ROG-VEDA",
    sub: "Available 24/7",
  },
  {
    icon: <MapPin size={24} />,
    title: "Visit Us",
    detail: "Healthcare Tech Park",
    sub: "Bangalore, Karnataka, India",
  },
  {
    icon: <Clock size={24} />,
    title: "Working Hours",
    detail: "Mon – Sun, 24/7",
    sub: "Including public holidays",
  },
];

const faqs = [
  {
    q: "How quickly can I get a treatment estimate?",
    a: "Our care team provides a detailed cost estimate within 24 hours of receiving your medical reports.",
  },
  {
    q: "Do you help with visa and travel arrangements?",
    a: "Yes! We provide end-to-end support including medical visa assistance, airport pickup, hotel booking, and local transportation.",
  },
  {
    q: "Are consultations free?",
    a: "Absolutely. Your initial consultation and treatment planning with our medical coordinators is completely free of charge.",
  },
  {
    q: "What languages does your team support?",
    a: "Our patient coordinators speak English, Hindi, Arabic, French, and Russian. We also offer translator support for 15+ other languages.",
  },
  {
    q: "Can I get a second opinion before deciding?",
    a: "Yes. We can arrange second opinions from specialists at different partner hospitals so you feel fully confident in your treatment plan.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="contact-page">
      {/* Back link */}
      <div className="contact-back-wrap">
        <Link to="/" className="contact-back-link">
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>

      {/* Hero */}
      <motion.section
        className="contact-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-hero-bg" />
        <div className="contact-hero-content">
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible">
            Get in <span>Touch</span>
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={1}>
            Have questions about your medical journey? Our dedicated care team
            is here to help you every step of the way.
          </motion.p>
        </div>
      </motion.section>

      {/* Contact Info Cards */}
      <motion.section
        className="contact-cards"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {contactCards.map((c, i) => (
          <motion.div className="contact-info-card" key={i} variants={fadeUp} custom={i}>
            <div className="contact-info-icon">{c.icon}</div>
            <h3>{c.title}</h3>
            <p className="contact-info-detail">{c.detail}</p>
            <p className="contact-info-sub">{c.sub}</p>
          </motion.div>
        ))}
      </motion.section>

      {/* Form + Why Reach Out */}
      <motion.section
        className="contact-main"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Form */}
        <motion.div className="contact-form-card" variants={fadeUp}>
          <h2><MessageSquare size={22} /> Send Us a Message</h2>
          <p className="contact-form-sub">
            Fill out the form below and our team will get back to you within 2 hours.
          </p>

          {submitted ? (
            <div className="contact-success">
              <CheckCircle2 size={48} />
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. Our care team will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="contact-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="contact-field">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us about the treatment you're looking for, your medical condition, or any questions you have..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="contact-submit-btn">
                <Send size={18} /> Send Message
              </button>
            </form>
          )}
        </motion.div>

        {/* Sidebar */}
        <motion.div className="contact-sidebar" variants={fadeUp} custom={1}>
          <div className="contact-sidebar-card">
            <div className="contact-sidebar-icon"><Headphones size={28} /></div>
            <h3>24/7 Patient Helpline</h3>
            <p>
              Our multilingual support team is available around the clock. Whether
              it's a medical emergency or a simple inquiry, we're always here.
            </p>
            <div className="contact-sidebar-highlight">+91 800-ROG-VEDA</div>
          </div>

          <div className="contact-sidebar-card">
            <div className="contact-sidebar-icon"><Globe size={28} /></div>
            <h3>International Offices</h3>
            <div className="contact-offices">
              <div className="contact-office">
                <strong>🇮🇳 India (HQ)</strong>
                <span>Healthcare Tech Park, Bangalore</span>
              </div>
              <div className="contact-office">
                <strong>🇦🇪 UAE</strong>
                <span>Dubai Healthcare City, Dubai</span>
              </div>
              <div className="contact-office">
                <strong>🇬🇧 United Kingdom</strong>
                <span>Harley Street, London</span>
              </div>
              <div className="contact-office">
                <strong>🇧🇩 Bangladesh</strong>
                <span>Gulshan Avenue, Dhaka</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* FAQ Section */}
      <motion.section
        className="contact-faq-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div className="contact-faq-header" variants={fadeUp}>
          <span className="contact-tag">FAQ</span>
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers to common questions about our services.</p>
        </motion.div>
        <div className="contact-faq-list">
          {faqs.map((f, i) => (
            <motion.div
              className={`contact-faq-item ${openFaq === i ? "contact-faq-item--open" : ""}`}
              key={i}
              variants={fadeUp}
              custom={i}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <div className="contact-faq-q">
                <span>{f.q}</span>
                <span className="contact-faq-toggle">{openFaq === i ? "−" : "+"}</span>
              </div>
              {openFaq === i && (
                <motion.div
                  className="contact-faq-a"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.3 }}
                >
                  {f.a}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
