import { useState, useEffect, useCallback, useRef } from "react";
import {
  Globe,
  Search as SearchIcon,
  ArrowDownNarrowWide,
  Star,
  TrendingUp,
  Building2,
  HeartPulse,
  MapPin,
  PiggyBank,
} from "lucide-react";
import SearchPanel from "../components/SearchPanel";
import HospitalCard from "../components/HospitalCard";
import ChatWidget from "../components/ChatWidget";
import CostComparisonChart from "../components/CostComparisonChart";
import SuccessRates from "../components/SuccessRates";
import HeroBlobs from "../components/HeroBlobs";
import HowItWorks from "../components/HowItWorks";
import { fetchFilters, searchHospitals } from "../api";
import { motion, useInView } from "framer-motion";

const SORT_OPTIONS = [
  { value: "price_asc", label: "Cheapest First", icon: ArrowDownNarrowWide },
  { value: "rating", label: "Highest Rated", icon: Star },
  { value: "success_rate", label: "Best Success Rate", icon: TrendingUp },
];

import { useSearchParams } from "react-router-dom";

// Count-up hook
function useCountUp(end, duration = 2000, start = 0, shouldRun = true) {
  const [value, setValue] = useState(start);
  useEffect(() => {
    if (!shouldRun) return;
    let startTs = null;
    const numEnd = parseInt(end);
    function step(ts) {
      if (!startTs) startTs = ts;
      const progress = Math.min((ts - startTs) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * numEnd));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [end, duration, shouldRun]);
  return value;
}

// Animated stat with count-up
function AnimatedStat({ icon, end, suffix, label, delay, isInView }) {
  const count = useCountUp(end, 2000, 0, isInView);
  return (
    <motion.div
      className="stat-item"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
    >
      <div className="stat-icon">{icon}</div>
      <motion.div
        className="stat-number"
        animate={isInView ? { scale: [1, 1.12, 1] } : {}}
        transition={{ delay: delay + 0.3, duration: 0.6, ease: "easeInOut" }}
      >
        {count}{suffix}
      </motion.div>
      <div className="stat-label">{label}</div>
    </motion.div>
  );
}

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({});
  const [hospitals, setHospitals] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("rating");

  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  // Filter state
  const [selectedCity, setSelectedCity] = useState(searchParams.get("city") || "");
  const [procedureQuery, setProcedureQuery] = useState(searchParams.get("procedure") || "");
  const [selectedProcedure, setSelectedProcedure] = useState(searchParams.get("procedure") || "");
  const [budgetMin, setBudgetMin] = useState(100000);
  const [budgetMax, setBudgetMax] = useState(3000000);

  // Load filters on mount
  useEffect(() => {
    fetchFilters()
      .then(setFilters)
      .catch(console.error);
  }, []);

  // Sync URL search params with local state when footer links are clicked
  useEffect(() => {
    const city = searchParams.get("city");
    if (city !== null) setSelectedCity(city);
    
    const procedure = searchParams.get("procedure");
    if (procedure !== null) {
      setProcedureQuery(procedure);
      setSelectedProcedure(procedure);
    }
  }, [searchParams]);

  // Search function
  const doSearch = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        city: selectedCity,
        procedure: selectedProcedure || procedureQuery || undefined,
        sort: sortBy,
      };

      // Only apply budget filter if user changed from defaults
      if (budgetMin > 100000 || budgetMax < 3000000) {
        params.budgetMin = budgetMin;
        params.budgetMax = budgetMax;
      }

      const data = await searchHospitals(params);
      setHospitals(data.hospitals);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedCity, selectedProcedure, procedureQuery, budgetMin, budgetMax, sortBy]);

  const handleManualSearch = useCallback(() => {
    doSearch();
    setTimeout(() => {
      document.getElementById("results-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  }, [doSearch]);

  // Initial load and sort change
  useEffect(() => {
    doSearch();
  }, [doSearch]);

  // ── Pagination ──────────────────────────────────────
  const PAGE_SIZE = 6;
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [hospitals]);

  const totalPages = Math.ceil(hospitals.length / PAGE_SIZE);
  const pagedHospitals = hospitals.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function goToPage(page) {
    setCurrentPage(page);
    document
      .getElementById("results-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function getPageNumbers() {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages = [];
    if (currentPage <= 4) {
      pages.push(1, 2, 3, 4, 5, "...", totalPages);
    } else if (currentPage >= totalPages - 3) {
      pages.push(1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
    }
    return pages;
  }

  return (
    <>
      {/* Hero */}
      <section className="hero" id="hero">
        <HeroBlobs />
        <motion.div
          className="hero-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Globe size={16} />
            Trusted by 50,000+ International Patients
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
          >
            World-Class Healthcare,{" "}
            <span>Indian Prices</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
          >
            Compare top hospitals across India by procedure, city, and budget.
            Save up to 80% on medical treatments with zero compromise on quality.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
          >
            <SearchPanel
              filters={filters}
              selectedCity={selectedCity}
              setSelectedCity={setSelectedCity}
              procedureQuery={procedureQuery}
              setProcedureQuery={setProcedureQuery}
              selectedProcedure={selectedProcedure}
              setSelectedProcedure={setSelectedProcedure}
              budgetMin={budgetMin}
              setBudgetMin={setBudgetMin}
              budgetMax={budgetMax}
              setBudgetMax={setBudgetMax}
              onSearch={handleManualSearch}
            />
          </motion.div>
        </motion.div>
      </section>


      {/* Stats with count-up */}
      <div className="stats-bar" id="stats-bar" ref={statsRef}>
        {/* Medical background atmosphere */}
        <div className="stats-bg-elements" aria-hidden="true">
          {/* Blurred stethoscope foreground */}
          <img 
            className="stats-bg-photo stats-bg-stethoscope" 
            src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=600&q=60" 
            alt="" 
          />
          {/* Out-of-focus hospital corridor */}
          <img 
            className="stats-bg-photo stats-bg-corridor" 
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=60" 
            alt="" 
          />
          {/* Animated heartbeat ECG line */}
          <svg className="stats-ecg-line" viewBox="0 0 600 60" preserveAspectRatio="none">
            <path
              d="M0,30 L80,30 L100,30 L110,8 L120,52 L130,20 L140,40 L150,30 L200,30 L280,30 L300,30 L310,8 L320,52 L330,20 L340,40 L350,30 L400,30 L480,30 L500,30 L510,8 L520,52 L530,20 L540,40 L550,30 L600,30"
              fill="none"
              stroke="rgba(13,148,136,0.18)"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="ecg-path"
            />
          </svg>
          {/* Medical equipment light glows */}
          <div className="stats-light stats-light-1"></div>
          <div className="stats-light stats-light-2"></div>
          <div className="stats-light stats-light-3"></div>
          {/* Bokeh circles */}
          <div className="stats-bokeh stats-bokeh-1"></div>
          <div className="stats-bokeh stats-bokeh-2"></div>
          <div className="stats-bokeh stats-bokeh-3"></div>
          <div className="stats-bokeh stats-bokeh-4"></div>
        </div>
        <AnimatedStat icon={<Building2 size={24} />} end={32} suffix="+" label="Partner Hospitals" delay={0} isInView={statsInView} />
        <AnimatedStat icon={<HeartPulse size={24} />} end={50} suffix="+" label="Procedures" delay={0.1} isInView={statsInView} />
        <AnimatedStat icon={<MapPin size={24} />} end={5} suffix="" label="Cities" delay={0.2} isInView={statsInView} />
        <AnimatedStat icon={<PiggyBank size={24} />} end={80} suffix="%" label="Cost Savings" delay={0.3} isInView={statsInView} />
      </div>

      <HowItWorks />

      {/* Results */}
      <section className="results-section" id="results-section">
        <div className="results-header">
          <div className="results-count">
            {!loading && hospitals.length > 0 && (
              <>
                Showing{" "}
                <strong>
                  {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, total)}
                </strong>{" "}
                of <strong>{total}</strong> hospital{total !== 1 ? "s" : ""}
              </>
            )}
          </div>
          <div className="sort-pills" id="sort-pills">
            {SORT_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.value}
                  className={`sort-pill${sortBy === opt.value ? " sort-pill--active" : ""}`}
                  onClick={() => setSortBy(opt.value)}
                >
                  <Icon size={15} />
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="loading-grid">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="skeleton-card">
                <div className="skeleton-image" />
                <div className="skeleton-body">
                  <div className="skeleton-line medium" />
                  <div className="skeleton-line short" />
                  <div className="skeleton-line" />
                  <div className="skeleton-line medium" />
                </div>
              </div>
            ))}
          </div>
        ) : hospitals.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <SearchIcon size={36} />
            </div>
            <h3>No hospitals found</h3>
            <p>Try adjusting your filters or search criteria to find more results.</p>
          </div>
        ) : (
          <>
            <motion.div 
              className="hospital-grid" 
              id="hospital-grid"
              key={currentPage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {pagedHospitals.map((hospital, index) => (
                <motion.div 
                  key={hospital.id}
                  initial={{ opacity: 0, y: 40, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 260, 
                    damping: 15,
                    bounce: 0.4,
                    delay: index * 0.1 
                  }}
                >
                  <HospitalCard hospital={hospital} index={index} />
                </motion.div>
              ))}
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination" id="pagination">
                <button
                  className="page-btn page-btn--arrow"
                  onClick={() => goToPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Previous page"
                >
                  ‹
                </button>

                {getPageNumbers().map((pg, i) =>
                  pg === "..." ? (
                    <span key={`ellipsis-${i}`} className="page-ellipsis">…</span>
                  ) : (
                    <button
                      key={pg}
                      className={`page-btn${currentPage === pg ? " page-btn--active" : ""}`}
                      onClick={() => goToPage(pg)}
                      aria-label={`Page ${pg}`}
                      aria-current={currentPage === pg ? "page" : undefined}
                    >
                      {pg}
                    </button>
                  )
                )}

                <button
                  className="page-btn page-btn--arrow"
                  onClick={() => goToPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="Next page"
                >
                  ›
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Interactive Charts Section */}
      <CostComparisonChart onSelectProcedure={(proc) => {
        setProcedureQuery(proc);
        setSelectedProcedure(proc);
      }} />
      <SuccessRates />

      {/* AI Chat Widget */}
      <ChatWidget hospitals={hospitals} />
    </>
  );
}
