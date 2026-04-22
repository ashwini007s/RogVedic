import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";

const ALL_DATA = [
  { name: "Heart Bypass",      US: 123000, UK: 45000, India: 5000  },
  { name: "Knee Replacement",  US: 40000,  UK: 18000, India: 3500  },
  { name: "Spine Surgery",     US: 82000,  UK: 35000, India: 5500  },
  { name: "Liver Transplant",  US: 500000, UK: 120000,India: 30000 },
  { name: "Cancer Treatment",  US: 150000, UK: 60000, India: 8000  },
  { name: "IVF Treatment",     US: 20000,  UK: 8000,  India: 1800  },
];

const TABS = ["All Procedures", "Heart Bypass", "Knee Replacement", "Spine Surgery", "Liver Transplant", "Cancer Treatment", "IVF Treatment"];

const COLORS = {
  US:    { bar: "#f43f5e", label: "United States" },
  UK:    { bar: "#3b82f6", label: "United Kingdom" },
  India: { bar: "#0d9488",  label: "India (Rogvedic)" },
};

function fmt(v) {
  if (v >= 1000) return `$${(v / 1000).toFixed(0)}k`;
  return `$${v}`;
}

// Custom Tooltip
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const us    = payload.find(p => p.dataKey === "US")?.value    ?? 0;
  const india = payload.find(p => p.dataKey === "India")?.value ?? 0;
  const saving = us > 0 ? Math.round(((us - india) / us) * 100) : 0;

  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip-title">{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} className="chart-tooltip-row">
          <span className="chart-tooltip-dot" style={{ background: COLORS[p.dataKey]?.bar ?? p.color }} />
          <span className="chart-tooltip-country">{COLORS[p.dataKey]?.label ?? p.name}</span>
          <span className="chart-tooltip-value">${p.value.toLocaleString()}</span>
        </div>
      ))}
      {saving > 0 && (
        <div className="chart-tooltip-saving">
          🎉 Save up to <strong>{saving}%</strong> vs US cost
        </div>
      )}
    </div>
  );
}

// Custom Legend
function CustomLegend() {
  return (
    <div className="chart-legend">
      {Object.entries(COLORS).map(([key, { bar, label }]) => (
        <div key={key} className="chart-legend-item">
          <span className="chart-legend-dot" style={{ background: bar }} />
          {label}
        </div>
      ))}
    </div>
  );
}

export default function CostComparisonChart({ onSelectProcedure }) {
  const [activeTab, setActiveTab] = useState("All Procedures");
  const [activeBar, setActiveBar] = useState(null);
  
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const handleProcedureClick = (tab) => {
    setActiveTab(tab);
    if (tab !== "All Procedures" && onSelectProcedure) {
      onSelectProcedure(tab);
    }
  };

  const chartData =
    activeTab === "All Procedures"
      ? ALL_DATA
      : ALL_DATA.filter(d => d.name === activeTab);

  return (
    <motion.section
      ref={ref}
      className="chart-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Header */}
      <div className="chart-header">
        <h2>Global Cost Comparison</h2>
        <p>Click a procedure to zoom in. See how much you can save by choosing India for your treatment.</p>
      </div>

      {/* Tabs */}
      <div className="chart-tabs">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`chart-tab${activeTab === tab ? " chart-tab--active" : ""}`}
            onClick={() => handleProcedureClick(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Savings callout for single-procedure view */}
      <AnimatePresence mode="wait">
        {activeTab !== "All Procedures" && (() => {
          const row = ALL_DATA.find(d => d.name === activeTab);
          if (!row) return null;
          const saving = Math.round(((row.US - row.India) / row.US) * 100);
          return (
            <motion.div
              key={activeTab}
              className="chart-callout"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <span className="chart-callout-emoji">💰</span>
              <span>
                India costs only <strong>${row.India.toLocaleString()}</strong> vs{" "}
                <strong>${row.US.toLocaleString()}</strong> in the US —{" "}
                a saving of <strong>{saving}%</strong>
              </span>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Chart */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          className="chart-container"
          initial={{ opacity: 0, scaleY: 0.92 }}
          animate={{ opacity: 1, scaleY: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{ transformOrigin: "bottom", cursor: "pointer" }}
        >
          <ResponsiveContainer width="100%" height={320}>
            {isInView ? (
              <BarChart
                data={chartData}
                margin={{ top: 20, right: 20, left: 10, bottom: 5 }}
                onMouseLeave={() => setActiveBar(null)}
                onClick={(state) => {
                  if (state && state.activePayload && state.activePayload.length > 0) {
                    const procName = state.activePayload[0].payload.name;
                    handleProcedureClick(procName);
                  }
                }}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.06)" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text-secondary)", fontSize: 13 }}
                  dy={10}
                />
                <YAxis
                  tickFormatter={fmt}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--text-muted)", fontSize: 12 }}
                  width={48}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(20,184,166,0.06)" }} />

                {["US", "UK", "India"].map((key) => (
                  <Bar
                    key={key}
                    dataKey={key}
                    name={COLORS[key].label}
                    radius={[6, 6, 0, 0]}
                    barSize={activeTab === "All Procedures" ? 22 : 48}
                    isAnimationActive={true}
                    animationDuration={1200}
                    animationEasing="cubic-bezier(0.2, 0.8, 0.2, 1)"
                    onMouseEnter={() => setActiveBar(key)}
                  >
                    {chartData.map((entry, i) => (
                      <Cell
                        key={`${key}-${i}`}
                        fill={COLORS[key].bar}
                        opacity={activeBar === null || activeBar === key ? 1 : 0.4}
                        style={{ transition: "opacity 0.2s" }}
                      />
                    ))}
                  </Bar>
                ))}
              </BarChart>
            ) : null}
          </ResponsiveContainer>
        </motion.div>
      </AnimatePresence>

      <CustomLegend />
    </motion.section>
  );
}
