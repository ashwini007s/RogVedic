import { motion } from "framer-motion";

const PARTICLES = [
  { emoji: "🩺", left: "8%",  top: "75%", duration: 8,  delay: 0,   animation: "floatParticle1" },
  { emoji: "💊", left: "15%", top: "60%", duration: 10, delay: 2,   animation: "floatParticle2" },
  { emoji: "🧬", left: "85%", top: "70%", duration: 9,  delay: 1,   animation: "floatParticle3" },
  { emoji: "❤️", left: "78%", top: "85%", duration: 11, delay: 3,   animation: "floatParticle1" },
  { emoji: "🔬", left: "25%", top: "80%", duration: 12, delay: 4,   animation: "floatParticle2" },
  { emoji: "🏥", left: "70%", top: "65%", duration: 10, delay: 1.5, animation: "floatParticle3" },
  { emoji: "⚕️", left: "50%", top: "90%", duration: 9,  delay: 5,   animation: "floatParticle1" },
  { emoji: "💉", left: "92%", top: "55%", duration: 11, delay: 2.5, animation: "floatParticle2" },
  { emoji: "🫀", left: "40%", top: "78%", duration: 8,  delay: 3.5, animation: "floatParticle3" },
  { emoji: "🧪", left: "60%", top: "88%", duration: 10, delay: 6,   animation: "floatParticle1" },
];

export default function HeroBlobs() {
  return (
    <div className="hero-blobs" aria-hidden="true">
      {/* Glowing orbs */}
      <motion.div
        className="blob blob-1"
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -40, 20, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob-2"
        animate={{
          x: [0, -40, 20, 0],
          y: [0, 30, -20, 0],
          scale: [1, 0.95, 1.05, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob blob-3"
        animate={{
          x: [0, 20, -30, 0],
          y: [0, -20, 30, 0],
          scale: [1, 1.05, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating medical icon particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="hero-particle"
          style={{
            left: p.left,
            top: p.top,
            animation: `${p.animation} ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        >
          {p.emoji}
        </span>
      ))}
    </div>
  );
}
