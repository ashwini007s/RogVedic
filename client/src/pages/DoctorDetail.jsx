import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Award, Stethoscope, GraduationCap, MapPin, Star, CalendarX, CheckCircle, Shield, Briefcase, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { useCurrency } from "../context/CurrencyContext";

const DOCTOR_DATABASE = {
  "Dr. Naresh Trehan": {
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    experience: "40+ Years",
    successRate: "99.1%",
    patientsTreated: "50,000+",
    education: ["MBBS - K.G. Medical College", "Diplomate - Am. Board of Surgery", "Diplomate - Am. Board of Cardiothoracic Surgery"],
    awards: ["Padma Bhushan", "Padma Shri", "Dr. B.C. Roy Award"],
    memberships: ["American College of Surgeons", "Society of Thoracic Surgeons"],
    about: "Dr. Naresh Trehan is a world-renowned cardiovascular and cardiothoracic surgeon, Chairman and Managing Director of Medanta. He has performed over 50,000 open heart surgeries and is highly sought after by international patients."
  },
  "Dr. Devi Prasad Shetty": {
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80",
    experience: "39+ Years",
    successRate: "98.9%",
    patientsTreated: "100,000+",
    education: ["MBBS - Kasturba Medical College", "MS - General Surgery", "FRCS - England"],
    awards: ["Padma Bhushan", "Padma Shri", "Ernst & Young Entrepreneur of the Year"],
    memberships: ["Cardiological Society of India", "British Medical Association"],
    about: "Dr. Devi Shetty is a celebrated cardiac surgeon and founder of Narayana Health. He is known as the 'Henry Ford of Heart Surgery' for pioneering high-volume, extremely affordable pediatric and adult cardiac care."
  },
  "Dr. Arvinder Singh Soin": {
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80",
    experience: "30+ Years",
    successRate: "95.5%",
    patientsTreated: "25,000+",
    education: ["MBBS - AIIMS", "MS - Surgery", "FRCS - Royal College of Surgeons (UK)"],
    awards: ["Padma Shri", "Swarasth Bharat Samman", "Medscape Pioneer Award"],
    memberships: ["International Liver Transplantation Society", "Association of Surgeons of India"],
    about: "Dr. A.S. Soin is India's most accomplished Liver Transplant Surgeon. He holds the record for performing the highest number of liver transplants in India and has trained over 200 surgeons globally."
  },
  "Dr. Sandeep Vaishya": {
    image: "https://images.unsplash.com/photo-1594824436998-ddba1e1c3b1e?w=400&q=80",
    experience: "25+ Years",
    successRate: "97.2%",
    patientsTreated: "15,000+",
    education: ["MBBS", "MS - General Surgery", "MCh - Neurosurgery (AIIMS)"],
    awards: ["Herbert Krause Medal", "Top Neurosurgeon in India Award"],
    memberships: ["Neurological Society of India", "Asian Congress of Neurological Surgeons"],
    about: "Dr. Sandeep Vaishya is a highly regarded neurosurgeon known for his expertise in minimally invasive brain and spine surgeries, Gamma Knife surgery, and deep brain stimulation."
  },
  "Dr. Ashok Rajgopal": {
    image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=80",
    experience: "35+ Years",
    successRate: "99.5%",
    patientsTreated: "35,000+",
    education: ["MBBS", "MS - Orthopedics", "FRCS - Edinburgh"],
    awards: ["Padma Shri", "Dr. B. C. Roy Award"],
    memberships: ["Indian Orthopaedic Association", "International Society of Arthroscopy"],
    about: "Dr. Ashok Rajgopal is a globally acclaimed joint replacement surgeon. He holds a unique record of performing over 25,000 total knee replacement surgeries and introduced minimally invasive knee surgery in India."
  }
};

const getDoctorDetails = (name) => {
  if (DOCTOR_DATABASE[name]) return DOCTOR_DATABASE[name];

  const genericImages = [
    "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
    "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
    "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80"
  ];
  const hash = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  return {
    image: genericImages[hash % genericImages.length],
    experience: "15+ Years",
    successRate: "98.2%",
    patientsTreated: "10,000+",
    education: [
      "MBBS - Top University, India",
      "MS/MD in Specialized Medicine",
      "International Fellowship"
    ],
    awards: [
      "Medical Excellence Award",
      "Best Surgeon Recognition",
      "Healthcare Pioneer Award"
    ],
    memberships: [
      "Indian Medical Association (IMA)",
      "Specialized Surgical Society",
      "International Medical Board"
    ],
    about: `A distinguished medical professional with over a decade and a half of experience in advanced surgical procedures. ${name} is known for pioneering minimally invasive techniques and delivering consistently high success rates for international patients.`
  };
};

export default function DoctorDetail() {
  const { name } = useParams();
  const decodedName = decodeURIComponent(name || "");
  const doctorData = getDoctorDetails(decodedName);

  return (
    <div className="detail-page" style={{ paddingTop: "2rem" }}>
      <Link to={-1} className="detail-back" style={{ display: "inline-flex", textDecoration: "none", marginBottom: "1.5rem" }}>
        <ArrowLeft size={18} /> Back to Hospital
      </Link>

      {/* Doctor Header */}
      <motion.div
        className="doctor-header-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="doctor-avatar">
          <img src={doctorData.image} alt={decodedName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div className="doctor-header-info">
          <div className="doctor-title-row">
            <h1>{decodedName}</h1>
            <span className="badge badge-jci">Senior Consultant</span>
          </div>
          <p className="doctor-specialty">Top Specialist Surgeon • Rogvedic Certified</p>
          <div className="doctor-metrics">
            <span className="metric-badge">
              <Star size={14} fill="#fbbf24" stroke="#fbbf24" /> 4.9 Rating
            </span>
            <span className="metric-badge">
              <Briefcase size={14} /> {doctorData.experience} Experience
            </span>
            <span className="metric-badge">
              <Stethoscope size={14} /> {doctorData.patientsTreated} Patients
            </span>
          </div>
        </div>
        <div className="doctor-header-cta">
          <Link to={`/get-quote?doctor=${encodeURIComponent(decodedName)}`} className="btn-primary doctor-cta-btn" style={{ animation: "goldGlow 2.5s ease-in-out infinite", background: "linear-gradient(135deg, var(--primary-600) 0%, var(--primary-800) 100%)", color: "white", textDecoration: "none" }}>
            Book Consultation
          </Link>
        </div>
      </motion.div>

      <div className="detail-content doctor-content-grid">
        {/* Main Info */}
        <div className="detail-main">
          <motion.div
            className="detail-card mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <h2><Shield size={20} color="var(--primary)" /> About {decodedName}</h2>
            <p>{doctorData.about}</p>
          </motion.div>

          <motion.div
            className="detail-card mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h2><GraduationCap size={20} color="var(--primary)" /> Education & Training</h2>
            <ul className="premium-list">
              {doctorData.education.map((edu, idx) => (
                <li key={idx}><CheckCircle size={16} color="var(--primary)" className="list-icon" /> {edu}</li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="detail-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h2><Award size={20} color="var(--primary)" /> Awards & Memberships</h2>
            <div className="doctor-grid-lists">
              <div>
                <h4 style={{ color: "var(--text)", marginBottom: "1rem" }}>Awards</h4>
                <ul className="premium-list">
                  {doctorData.awards.map((award, idx) => (
                    <li key={idx}><Award size={16} color="var(--primary)" className="list-icon" /> {award}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 style={{ color: "var(--text)", marginBottom: "1rem" }}>Memberships</h4>
                <ul className="premium-list">
                  {doctorData.memberships.map((mem, idx) => (
                    <li key={idx}><Shield size={16} color="var(--text-muted)" className="list-icon" /> {mem}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="detail-sidebar">
          <motion.div
            className="detail-sidebar-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h3>Quick Facts</h3>
            <div className="detail-stat-row">
              <span className="detail-stat-label">Success Rate</span>
              <span className="detail-stat-value" style={{ color: "#059669" }}>{doctorData.successRate}</span>
            </div>
            <div className="detail-stat-row">
              <span className="detail-stat-label">Wait Time</span>
              <span className="detail-stat-value">1-2 Weeks</span>
            </div>
            <div className="detail-stat-row">
              <span className="detail-stat-label">Languages</span>
              <span className="detail-stat-value">English, Hindi</span>
            </div>
            <div className="detail-stat-row">
              <span className="detail-stat-label">Teleconsultation</span>
              <span className="detail-stat-value" style={{ color: "#059669" }}>Available</span>
            </div>
          </motion.div>

          <motion.div
            className="detail-sidebar-card detail-quote-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h3><CalendarX size={18} style={{ verticalAlign: "middle", marginRight: 6 }}/> Next Available</h3>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "0.5rem" }}>
              Virtual Consult: <strong style={{ color: "var(--text)" }}>Within 48 hours</strong>
            </p>
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>
              In-person: <strong style={{ color: "var(--text)" }}>Depends on visa</strong>
            </p>
            
            <Link 
              to={`/get-quote?doctor=${encodeURIComponent(decodedName)}`} 
              className="detail-cta-btn"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
            >
              <Phone size={18} style={{ verticalAlign: "middle", marginRight: 6 }} />
              Request Appointment
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
