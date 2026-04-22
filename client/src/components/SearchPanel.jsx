import { useState, useRef, useEffect } from "react";
import { Search, MapPin, IndianRupee, DollarSign } from "lucide-react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import { useCurrency } from "../context/CurrencyContext";

const CITIES = ["Delhi", "Gurgaon", "Mumbai", "Bangalore", "Chennai"];

export default function SearchPanel({
  filters,
  selectedCity,
  setSelectedCity,
  procedureQuery,
  setProcedureQuery,
  selectedProcedure,
  setSelectedProcedure,
  budgetMin,
  setBudgetMin,
  budgetMax,
  setBudgetMax,
  onSearch,
}) {
  const { formatPrice, currency } = useCurrency();
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Filter procedures based on query
  const allProcedures = filters.procedures || [];
  const suggestions = procedureQuery.trim()
    ? allProcedures.filter((p) =>
        p.toLowerCase().includes(procedureQuery.toLowerCase())
      )
    : allProcedures;

  // Close suggestions on outside click
  useEffect(() => {
    function handleClick(e) {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target) &&
        inputRef.current &&
        !inputRef.current.contains(e.target)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleInputChange(e) {
    const val = e.target.value;
    setProcedureQuery(val);
    setSelectedProcedure("");
    setShowSuggestions(true);
    setHighlightIndex(-1);
  }

  function handleSelect(proc) {
    setSelectedProcedure(proc);
    setProcedureQuery(proc);
    setShowSuggestions(false);
    setHighlightIndex(-1);
  }

  function handleClear() {
    setProcedureQuery("");
    setSelectedProcedure("");
    setShowSuggestions(false);
    inputRef.current?.focus();
  }

  function handleKeyDown(e) {
    if (!showSuggestions || suggestions.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (highlightIndex >= 0 && highlightIndex < suggestions.length) {
        handleSelect(suggestions[highlightIndex]);
      } else {
        onSearch();
      }
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  }

  // Slider percentage calculations
  const SLIDER_MIN = 100000;
  const SLIDER_MAX = 3000000;

  return (
    <div className="search-panel" id="search-panel">
      <div className="search-grid">
        {/* Procedure Autocomplete */}
        <div className="search-field autocomplete-wrapper">
          <label htmlFor="procedure-input">
            <Search size={13} style={{ verticalAlign: "middle", marginRight: 4 }} />
            Procedure
          </label>
          <div className="autocomplete-input-wrap">
            <input
              ref={inputRef}
              id="procedure-input"
              type="text"
              placeholder="e.g. Knee Replacement, CABG..."
              value={procedureQuery}
              onChange={handleInputChange}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
            />
            {procedureQuery && (
              <button
                className="autocomplete-clear"
                onClick={handleClear}
                aria-label="Clear"
                type="button"
              >
                ×
              </button>
            )}
          </div>
          {showSuggestions && suggestions.length > 0 && (
            <ul className="autocomplete-dropdown" ref={suggestionsRef}>
              {suggestions.map((proc, i) => (
                <li
                  key={proc}
                  className={`autocomplete-item${i === highlightIndex ? " highlighted" : ""}${proc === selectedProcedure ? " selected" : ""}`}
                  onMouseDown={() => handleSelect(proc)}
                  onMouseEnter={() => setHighlightIndex(i)}
                >
                  {procedureQuery.trim() ? (
                    <HighlightMatch text={proc} query={procedureQuery} />
                  ) : (
                    proc
                  )}
                </li>
              ))}
            </ul>
          )}
          {showSuggestions && procedureQuery.trim() && suggestions.length === 0 && (
            <ul className="autocomplete-dropdown" ref={suggestionsRef}>
              <li className="autocomplete-item autocomplete-empty">
                No procedures found
              </li>
            </ul>
          )}
        </div>

        {/* City Dropdown */}
        <div className="search-field">
          <label htmlFor="city-select">
            <MapPin size={13} style={{ verticalAlign: "middle", marginRight: 4 }} />
            City
          </label>
          <select
            id="city-select"
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
          >
            <option value="">All Cities</option>
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Budget Slider */}
        <div className="search-field">
          <label>
            {currency === "INR" ? (
              <IndianRupee size={13} style={{ verticalAlign: "middle", marginRight: 4 }} />
            ) : (
              <DollarSign size={13} style={{ verticalAlign: "middle", marginRight: 4 }} />
            )}
            Budget: {formatPrice(budgetMin)} – {formatPrice(budgetMax)}
          </label>
          <div className="custom-slider-container">
            <Slider
              range
              min={SLIDER_MIN}
              max={SLIDER_MAX}
              step={50000}
              value={[budgetMin, budgetMax]}
              onChange={(value) => {
                setBudgetMin(value[0]);
                setBudgetMax(value[1]);
              }}
              allowCross={false}
              className="premium-budget-slider"
            />
          </div>
        </div>
      </div>

      <button className="search-btn" id="search-btn" onClick={onSearch}>
        <Search size={20} />
        Search Hospitals
      </button>
    </div>
  );
}

/** Highlights matched substring in bold */
function HighlightMatch({ text, query }) {
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <strong>{text.slice(idx, idx + query.length)}</strong>
      {text.slice(idx + query.length)}
    </>
  );
}
