export default function WatermarkGlobe() {
  return (
    <div className="watermark-globe-container">
      <svg className="watermark-globe" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        {/* Lat rings */}
        {[50, 85, 120, 155].map((r, i) => (
          <ellipse key={i} cx="200" cy="200" rx={r} ry={r * 0.38}
            fill="none" stroke="rgba(255, 255, 255, 0.3)" strokeWidth="1.2" />
        ))}
        {/* Lng lines */}
        {[0, 36, 72, 108, 144].map((a, i) => (
          <ellipse key={i} cx="200" cy="200" rx="0" ry="165"
            fill="none" stroke="rgba(255, 255, 255, 0.25)" strokeWidth="1.2"
            transform={`rotate(${a},200,200)`} />
        ))}
        {/* Sphere border */}
        <circle cx="200" cy="200" r="160"
          fill="none" stroke="rgba(255, 255, 255, 0.45)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
