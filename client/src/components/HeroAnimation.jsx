import { useEffect, useRef } from "react";

const ARCS = [
  { id: 1, d: "M 90,150 Q 200,70  310,130", delay: 0 },
  { id: 2, d: "M 110,210 Q 200,260 300,170", delay: 1.2 },
  { id: 3, d: "M 80,250  Q 190,160 310,230", delay: 2.4 },
  { id: 4, d: "M 130,120 Q 220,200 290,180", delay: 0.6 },
];

const DOTS = [
  { cx: 90, cy: 150 }, { cx: 310, cy: 130 },
  { cx: 110, cy: 210 }, { cx: 300, cy: 170 },
  { cx: 80, cy: 250 }, { cx: 310, cy: 230 },
  { cx: 130, cy: 120 }, { cx: 290, cy: 180 },
];

const CARDS = [
  {
    icon: "🏥",
    title: "Trusted Hospitals",
    sub: "JCI & NABH accredited centres",
    badge: "Verified",
    badgeGreen: false,
    delay: "0.4s",
  },
  {
    icon: "🩺",
    title: "Skilled Doctors",
    sub: "500+ top-rated specialists",
    stars: true,
    delay: "1s",
  },
  {
    icon: "💰",
    title: "Affordable Procedures",
    sub: "Save up to 80% vs US costs",
    badge: "80% Off",
    badgeGreen: true,
    delay: "1.7s",
  },
];

export default function HeroAnimation() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles = Array.from({ length: 22 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.3,
      dx: (Math.random() - 0.5) * 0.2,
      dy: (Math.random() - 0.5) * 0.2,
      a: Math.random() * 0.4 + 0.1,
    }));

    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56,189,248,${p.a})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="han-wrap" aria-hidden="true">
      <canvas ref={canvasRef} className="han-particles" />

      <div className="han-inner">
        {/* Globe */}
        <div className="han-globe-zone">
          <svg className="han-globe" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="hg1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.20" />
                <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hg2" cx="38%" cy="35%" r="60%">
                <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0369a1" stopOpacity="0.05" />
              </radialGradient>
              <linearGradient id="hg3" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
                <stop offset="50%" stopColor="#34d399" stopOpacity="1" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
              <filter id="hgf">
                <feGaussianBlur stdDeviation="2" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            <circle cx="200" cy="200" r="180" fill="url(#hg1)" />
            {[50, 85, 120, 155].map((r, i) => (
              <ellipse key={i} cx="200" cy="200" rx={r} ry={r * 0.38}
                fill="none" stroke="rgba(56,189,248,0.14)" strokeWidth="0.8" />
            ))}
            {[0, 36, 72, 108, 144].map((a, i) => (
              <ellipse key={i} cx="200" cy="200" rx="0" ry="165"
                fill="none" stroke="rgba(56,189,248,0.10)" strokeWidth="0.8"
                transform={`rotate(${a},200,200)`} />
            ))}
            <circle cx="200" cy="200" r="160"
              fill="url(#hg2)" stroke="rgba(56,189,248,0.18)" strokeWidth="1" />

            {ARCS.map(arc => (
              <path key={arc.id} d={arc.d}
                fill="none" stroke="url(#hg3)" strokeWidth="1.6"
                strokeLinecap="round" filter="url(#hgf)"
                className={`han-arc han-arc-${arc.id}`}
                style={{ animationDelay: `${arc.delay}s` }} />
            ))}
            {DOTS.map((d, i) => (
              <circle key={i} cx={d.cx} cy={d.cy} r="3.5"
                fill="#34d399" filter="url(#hgf)"
                className={`han-dot han-dot-${(i % 4) + 1}`} />
            ))}

            {/* ECG */}
            <polyline className="han-ecg"
              points="30,345 80,345 100,318 112,368 124,330 140,345 200,345 270,345"
              fill="none" stroke="#34d399" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" filter="url(#hgf)" />
          </svg>
        </div>

        {/* Cards */}
        <div className="han-cards">
          {CARDS.map((c, i) => (
            <div key={i} className="han-card" style={{ animationDelay: c.delay }}>
              <span className="han-card-icon">{c.icon}</span>
              <div className="han-card-text">
                <div className="han-card-title">{c.title}</div>
                <div className="han-card-sub">{c.sub}</div>
              </div>
              {c.stars && <div className="han-card-stars">★★★★★</div>}
              {c.badge && (
                <div className={`han-card-badge${c.badgeGreen ? " han-card-badge--g" : ""}`}>
                  {c.badge}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
