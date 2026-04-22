import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  MapPin,
  Bed,
  Calendar,
  Shield,
  Clock,
  Phone,
  Award,
  TrendingUp,
  Users,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { fetchHospital } from "../api";
import { useCurrency } from "../context/CurrencyContext";

export default function HospitalDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    fetchHospital(id)
      .then(setHospital)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="detail-page">
        <div className="skeleton-card" style={{ borderRadius: 24 }}>
          <div className="skeleton-image" style={{ height: 360 }} />
          <div className="skeleton-body">
            <div className="skeleton-line medium" />
            <div className="skeleton-line short" />
            <div className="skeleton-line" />
            <div className="skeleton-line medium" />
          </div>
        </div>
      </div>
    );
  }

  if (!hospital) {
    return (
      <div className="detail-page">
        <div className="empty-state">
          <h3>Hospital not found</h3>
          <p>The hospital you are looking for does not exist.</p>
          <button
            className="detail-back"
            style={{ marginTop: "1rem" }}
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={18} /> Go Back Home
          </button>
        </div>
      </div>
    );
  }

  const avgSuccessRate = hospital.procedures.length > 0
    ? (hospital.procedures.reduce((sum, p) => sum + (p.successRate || 0), 0) / hospital.procedures.length).toFixed(1)
    : null;

  return (
    <div className="detail-page" id="hospital-detail">
      <motion.button 
        className="detail-back" 
        onClick={() => navigate("/")}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        <ArrowLeft size={18} /> Back to Search
      </motion.button>

      {/* Hero Image */}
      <motion.div 
        className="detail-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <img src={hospital.image} alt={hospital.name} />
        <div className="detail-hero-overlay">
          <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
            {hospital.accreditation.map((acc) => (
              <span key={acc} className={`badge badge-${acc.toLowerCase()}`}>
                {acc}
              </span>
            ))}
          </div>
          <h1>{hospital.name}</h1>
          <div className="location-line">
            <MapPin size={18} />
            {hospital.city}, {hospital.state}
            <span style={{ margin: "0 8px" }}>·</span>
            <Star size={16} fill="#fbbf24" stroke="#fbbf24" />
            {hospital.rating} ({hospital.reviewCount.toLocaleString()} reviews)
          </div>
        </div>
      </motion.div>

      {/* Quick Stats Row */}
      <motion.div 
        className="detail-quick-stats"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <div className="detail-quick-stat">
          <Calendar size={18} className="dqs-icon" />
          <div>
            <span className="dqs-value">{hospital.yearEstablished}</span>
            <span className="dqs-label">Established</span>
          </div>
        </div>
        <div className="detail-quick-stat">
          <Bed size={18} className="dqs-icon" />
          <div>
            <span className="dqs-value">{hospital.beds.toLocaleString()}</span>
            <span className="dqs-label">Total Beds</span>
          </div>
        </div>
        <div className="detail-quick-stat">
          <Star size={18} className="dqs-icon" fill="#fbbf24" stroke="#fbbf24" />
          <div>
            <span className="dqs-value">{hospital.rating}/5</span>
            <span className="dqs-label">{hospital.reviewCount.toLocaleString()} Reviews</span>
          </div>
        </div>
        {avgSuccessRate && (
          <div className="detail-quick-stat">
            <TrendingUp size={18} className="dqs-icon" />
            <div>
              <span className="dqs-value">{avgSuccessRate}%</span>
              <span className="dqs-label">Avg Success Rate</span>
            </div>
          </div>
        )}
      </motion.div>

      {/* Content Grid */}
      <div className="detail-content">
        {/* Main Content */}
        <div>
          {/* About */}
          <motion.div 
            className="detail-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
          >
            <h2>
              <Shield size={20} color="var(--primary)" /> About the Hospital
            </h2>
            <p>{hospital.description}</p>
          </motion.div>

          {/* Specialties */}
          <motion.div 
            className="detail-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            <h2><Award size={20} color="var(--primary)" /> Specialties</h2>
            <div className="detail-specialties-grid">
              {hospital.specialties.map((s) => (
                <span key={s} className="detail-specialty-chip">
                  <CheckCircle size={14} /> {s}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Procedures Table */}
          <motion.div 
            className="detail-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            <h2>
              <Clock size={20} color="var(--primary)" /> Procedures & Pricing
            </h2>
            <div className="detail-table-wrap">
              <table className="detail-procedures-table">
                <thead>
                  <tr>
                    <th>Procedure</th>
                    <th>Doctor</th>
                    <th>Cost</th>
                    <th>Success</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {hospital.procedures.map((p, idx) => (
                    <motion.tr 
                      key={p.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + idx * 0.05, duration: 0.3 }}
                    >
                      <td className="procedure-name-td">{p.name}</td>
                      <td>
                        {p.doctor ? (
                          <Link 
                            to={`/doctor/${encodeURIComponent(p.doctor)}`}
                            className="doctor-link"
                          >
                            👤 {p.doctor}
                          </Link>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="procedure-cost-td">{formatPrice(p.cost)}</td>
                      <td>
                        {p.successRate && (
                          <span className="success-pill">
                            {p.successRate}%
                          </span>
                        )}
                      </td>
                      <td style={{ whiteSpace: "nowrap" }}>{p.duration}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div>
          <motion.div 
            className="detail-sidebar-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h3 style={{ marginBottom: "1.5rem" }}>Contact & Location</h3>
            
            <div style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem", alignItems: "flex-start" }}>
              <div style={{ background: "var(--primary-50)", color: "var(--primary-700)", padding: "10px", borderRadius: "10px", display: "flex" }}>
                <MapPin size={20} />
              </div>
              <div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px", fontWeight: "600" }}>Address</div>
                <div style={{ color: "var(--text)", fontSize: "0.95rem", lineHeight: "1.5", fontWeight: "600" }}>
                  Premium Healthcare Block,<br/>
                  {hospital.city}, {hospital.state}, India
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem", alignItems: "flex-start" }}>
              <div style={{ background: "var(--primary-50)", color: "var(--primary-700)", padding: "10px", borderRadius: "10px", display: "flex" }}>
                <Phone size={20} />
              </div>
              <div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px", fontWeight: "600" }}>Emergency / Appointments</div>
                <div style={{ color: "var(--text)", fontSize: "0.95rem", fontWeight: "600" }}>
                  +91 800-ROG-VEDA
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem", alignItems: "flex-start" }}>
              <div style={{ background: "var(--primary-50)", color: "var(--primary-700)", padding: "10px", borderRadius: "10px", display: "flex" }}>
                <Clock size={20} />
              </div>
              <div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px", fontWeight: "600" }}>Operating Hours</div>
                <div style={{ color: "var(--text)", fontSize: "0.95rem", fontWeight: "600" }}>
                  Open 24/7
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", paddingTop: "1.25rem", borderTop: "1px dashed var(--surface-3)", alignItems: "flex-start" }}>
              <div style={{ background: "var(--primary-700)", color: "white", padding: "10px", borderRadius: "10px", display: "flex" }}>
                <Users size={20} />
              </div>
              <div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "4px", fontWeight: "600" }}>Dedicated International Desk</div>
                <div style={{ color: "var(--text)", fontSize: "0.95rem", fontWeight: "600" }}>
                  Floor 2, Wing A
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="detail-sidebar-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <h3>Facilities</h3>
            <div className="facility-tags">
              {hospital.facilities.map((f) => (
                <span key={f} className="facility-tag">
                  {f}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="detail-sidebar-card detail-quote-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <h3>🩺 Get a Free Quote</h3>
            <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", marginBottom: 12 }}>
              Speak with our medical tourism experts for personalized treatment
              plans and cost estimates.
            </p>
            <Link 
              to={`/get-quote?hospital=${encodeURIComponent(hospital.name)}`} 
              className="detail-cta-btn"
              style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none' }}
            >
              <Phone size={18} style={{ verticalAlign: "middle", marginRight: 6 }} />
              Contact Hospital
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
