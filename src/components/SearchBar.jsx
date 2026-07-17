import { Search, X } from "lucide-react";

export default function SearchBar({ query, onChange }) {
  return (
    <div className="search-bar-wrapper">
      <Search size={18} className="search-bar-icon" />
      <input
        type="text"
        className="search-bar-input"
        placeholder="Search articles by title, tag, or category..."
        value={query}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search articles"
      />
      {query && (
        <button
          className="search-bar-clear"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}