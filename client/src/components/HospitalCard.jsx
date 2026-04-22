import { useNavigate } from "react-router-dom";
import { Star, MapPin, Bed } from "lucide-react";
import { useCurrency } from "../context/CurrencyContext";

export default function HospitalCard({ hospital, index }) {
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const procedures = hospital.matchingProcedures || hospital.procedures;
  const displayProcedures = procedures.slice(0, 2);

  return (
    <div
      className="hospital-card"
      id={`hospital-card-${hospital.id}`}
      style={{ animationDelay: `${index * 0.08}s` }}
      onClick={() => navigate(`/hospital/${hospital.id}`)}
    >
      <div className="hospital-card-image">
        <img
          src={hospital.image}
          alt={hospital.name}
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=600&q=80";
          }}
        />

        <div className="hospital-card-rating">
          <Star size={14} fill="#fbbf24" stroke="#fbbf24" />
          {hospital.rating} ({hospital.reviewCount.toLocaleString()})
        </div>
      </div>
      <div className="hospital-card-body">
        <h3 className="hospital-card-name">{hospital.name}</h3>
        <div className="hospital-card-location">
          <MapPin size={12} />
          {hospital.city}, {hospital.state}
        </div>
        <div className="hospital-card-specialties">
          {hospital.specialties.slice(0, 3).map((s) => (
            <span key={s} className="specialty-tag">{s}</span>
          ))}
        </div>
        {displayProcedures.length > 0 && (
          <div className="hospital-card-procedures">
            {displayProcedures.map((p) => (
              <div key={p.name} className="procedure-item">
                <span className="procedure-name">{p.name}</span>
                <span className="procedure-cost">{formatPrice(p.cost)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="hospital-card-footer">
        <span className="beds-info">
          <Bed size={14} style={{ verticalAlign: "middle", marginRight: 4 }} />
          {hospital.beds} beds · Est. {hospital.yearEstablished}
        </span>
        <button className="view-details">View Details →</button>
      </div>
    </div>
  );
}
