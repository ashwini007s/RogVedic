import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, Award, Globe, Heart, Users, Building2, Stethoscope, Plane, BadgeCheck, Clock, HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const stats = [
  { icon: <Users size={28} />, value: "15,000+", label: "Patients Served" },
  { icon: <Building2 size={28} />, value: "50+", label: "Partner Hospitals" },
  { icon: <Stethoscope size={28} />, value: "500+", label: "Expert Doctors" },
  { icon: <Globe size={28} />, value: "40+", label: "Countries Reached" },
];

const values = [
  {
    icon: <Heart size={24} />,
    title: "Patient-First Approach",
    desc: "Every decision we make is centered around the patient's well-being, comfort, and safety. Your health journey is our top priority.",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Uncompromising Quality",
    desc: "We partner exclusively with JCI and NABH accredited hospitals that meet the highest international standards of medical care.",
  },
  {
    icon: <BadgeCheck size={24} />,
    title: "Transparent Pricing",
    desc: "No hidden fees. We provide detailed cost breakdowns upfront so you can make informed decisions with complete confidence.",
  },
  {
    icon: <HeartHandshake size={24} />,
    title: "End-to-End Support",
    desc: "From initial consultation to post-treatment follow-ups, our dedicated care coordinators are with you every step of the way.",
  },
];

const journey = [
  {
    step: "01",
    title: "Research & Discovery",
    desc: "Founded in 2020, Rogvedic started with a simple mission — to make world-class Indian healthcare accessible to everyone globally. We noticed that patients abroad often struggled to find reliable, affordable, and quality medical care.",
  },
  {
    step: "02",
    title: "Building Trust",
    desc: "We built partnerships with India's top JCI and NABH accredited hospitals, personally vetting each facility. Our founders visited 200+ hospitals across 15 cities to handpick the best for our patients.",
  },
  {
    step: "03",
    title: "Growing Impact",
    desc: "Today, we've helped over 15,000 international patients from 40+ countries receive life-changing medical treatment in India — from complex cardiac surgeries to advanced cancer therapies and joint replacements.",
  },
];

const team = [
  { name: "Ashwini Sagar", role: "Founder & CEO", detail: "Software developer with 3 years of experience in healthcare domain." },
  { name: "Ashwini Sagar", role: "Head of Patient Relations", detail: "Multilingual care specialist fluent in 3 languages, ensuring seamless patient communication." },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* Back link */}
      <div className="about-back-wrap">
        <Link to="/" className="about-back-link">
          <ArrowLeft size={18} /> Back to Home
        </Link>
      </div>

      {/* Hero Banner */}
      <motion.section
        className="about-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="about-hero-bg" />
        <div className="about-hero-content">
          <motion.h1 variants={fadeUp} initial="hidden" animate="visible">
            About <span>Rogvedic</span>
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={1}>
            India's most trusted medical tourism platform — bridging the gap between
            world-class healthcare and patients around the globe.
          </motion.p>
        </div>
      </motion.section>

      {/* Stats Row */}
      <motion.section
        className="about-stats"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {stats.map((s, i) => (
          <motion.div className="about-stat-card" key={i} variants={fadeUp} custom={i}>
            <div className="about-stat-icon">{s.icon}</div>
            <div className="about-stat-value">{s.value}</div>
            <div className="about-stat-label">{s.label}</div>
          </motion.div>
        ))}
      </motion.section>

      {/* Mission Section */}
      <motion.section
        className="about-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div className="about-section-header" variants={fadeUp}>
          <span className="about-tag">Our Mission</span>
          <h2>Making Healthcare Borderless</h2>
          <p>
            We believe that geography should never be a barrier to receiving excellent
            medical care. Rogvedic exists to democratize access to India's world-renowned
            healthcare system — offering treatments at a fraction of the global cost,
            without compromising on quality, safety, or patient experience.
          </p>
        </motion.div>

        <div className="about-mission-grid">
          <motion.div className="about-mission-card" variants={fadeUp} custom={0}>
            <Plane size={32} className="about-mission-icon" />
            <h3>Seamless Medical Journeys</h3>
            <p>
              We handle everything — from visa assistance and airport pickups to hospital
              appointments, accommodation, and post-treatment recovery. You focus on healing;
              we take care of the rest.
            </p>
          </motion.div>
          <motion.div className="about-mission-card" variants={fadeUp} custom={1}>
            <Clock size={32} className="about-mission-icon" />
            <h3>24/7 Dedicated Support</h3>
            <p>
              Our multilingual care coordinators are available around the clock. Whether you
              need help at 3 AM or want a second opinion on your treatment plan, we're just a
              call away.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Our Story Timeline */}
      <motion.section
        className="about-section about-section--alt"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div className="about-section-header" variants={fadeUp}>
          <span className="about-tag">Our Story</span>
          <h2>The Rogvedic Journey</h2>
        </motion.div>
        <div className="about-timeline">
          {journey.map((j, i) => (
            <motion.div className="about-timeline-item" key={i} variants={fadeUp} custom={i}>
              <div className="about-timeline-step">{j.step}</div>
              <div className="about-timeline-body">
                <h3>{j.title}</h3>
                <p>{j.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Values Section */}
      <motion.section
        className="about-section"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div className="about-section-header" variants={fadeUp}>
          <span className="about-tag">Our Values</span>
          <h2>What We Stand For</h2>
        </motion.div>
        <div className="about-values-grid">
          {values.map((v, i) => (
            <motion.div className="about-value-card" key={i} variants={fadeUp} custom={i}>
              <div className="about-value-icon">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Team Section */}
      <motion.section
        className="about-section about-section--alt"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div className="about-section-header" variants={fadeUp}>
          <span className="about-tag">Our Team</span>
          <h2>The People Behind Rogvedic</h2>
          <p>A passionate team of healthcare professionals, technologists, and patient advocates.</p>
        </motion.div>
        <div className="about-team-grid">
          {team.map((t, i) => (
            <motion.div className="about-team-card" key={i} variants={fadeUp} custom={i}>
              <div className="about-team-avatar">
                {t.name.split(" ").map(n => n[0]).join("")}
              </div>
              <h3>{t.name}</h3>
              <span className="about-team-role">{t.role}</span>
              <p>{t.detail}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        className="about-cta"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div className="about-cta-inner" variants={fadeUp}>
          <h2>Ready to Start Your Medical Journey?</h2>
          <p>
            Join 15,000+ patients who've trusted Rogvedic for safe, affordable, and
            world-class medical treatment in India.
          </p>
          <Link to="/" className="about-cta-btn">
            Explore Treatments
          </Link>
        </motion.div>
      </motion.section>
    </div>
  );
}
