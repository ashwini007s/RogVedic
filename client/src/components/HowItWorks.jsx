import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, x: -30, scale: 0.95 },
  show: { 
    opacity: 1, 
    x: 0, 
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

export default function HowItWorks() {
  const steps = [
    { num: 1, title: "Search your procedure", desc: "Find top-rated specialists and hospitals." },
    { num: 2, title: "Compare hospitals & costs", desc: "Review real costs, success rates, and facilities." },
    { num: 3, title: "Connect with a facilitator", desc: "Get free quotes and travel assistance." }
  ];

  return (
    <section className="hiw-section">
      <div className="hiw-inner">
        <motion.h2 
          className="hiw-title"
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          How It Works
        </motion.h2>
        <motion.div 
          className="hiw-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {steps.map((step) => (
            <motion.div 
              key={step.num}
              className="hiw-card"
              variants={cardVariants}
              whileHover={{ y: -6, boxShadow: "0 0 16px rgba(201, 168, 76, 0.25), 0 12px 28px rgba(0,0,0,0.08)" }}
            >
              <div className="hiw-num">{step.num}</div>
              <h3 className="hiw-card-title">{step.title}</h3>
              <p className="hiw-desc">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
