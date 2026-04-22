import { motion, useInView } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const SUCCESS_DATA = [
  { label: "Orthopedic Surgeries", value: 99, color: "#10b981" },
  { label: "Cardiac Procedures", value: 98, color: "#0ea5e9" },
  { label: "Oncology Care", value: 96, color: "#8b5cf6" },
  { label: "Patient Satisfaction", value: 98, color: "#f59e0b" },
];

function DonutChart({ value, label, color, delay, isVisible }) {
  const circumference = 2 * Math.PI * 40;
  const strokeDashoffset = isVisible ? circumference - (value / 100) * circumference : circumference;

  return (
    <motion.div 
      className="donut-wrapper"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
    >
      <div className="donut-chart-container">
        <svg className="donut-svg" viewBox="0 0 100 100">
          <circle
            cx="50" cy="50" r="40"
            fill="none"
            stroke="var(--surface-3)"
            strokeWidth="8"
          />
          <circle
            cx="50" cy="50" r="40"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            style={{
              transition: "stroke-dashoffset 1.5s ease-out",
              transitionDelay: `${delay}s`,
              transform: "rotate(-90deg)",
              transformOrigin: "50% 50%"
            }}
          />
        </svg>
        <div className="donut-value">
          <NumberCounter target={value} isActive={isVisible} delay={delay} />%
        </div>
      </div>
      <div className="donut-label">{label}</div>
    </motion.div>
  );
}

function NumberCounter({ target, isActive, delay }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    
    let startTimestamp = null;
    const duration = 1500; // ms
    const initialDelay = delay * 1000;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp - initialDelay;
      
      if (elapsed > 0) {
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        setCount(Math.floor(ease * target));
      }
      
      if (elapsed < duration) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [isActive, target, delay]);

  return <span>{count}</span>;
}

export default function SuccessRates() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  return (
    <section className="success-section" ref={sectionRef}>
      <div className="success-header">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          World-Class Clinical Outcomes
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          High success rates comparable to leading US and UK medical centers, 
          driven by board-certified specialists and advanced technology.
        </motion.p>
      </div>

      <div className="donuts-grid">
        {SUCCESS_DATA.map((item, index) => (
          <DonutChart 
            key={index} 
            {...item} 
            delay={index * 0.15}
            isVisible={isInView}
          />
        ))}
      </div>
    </section>
  );
}
