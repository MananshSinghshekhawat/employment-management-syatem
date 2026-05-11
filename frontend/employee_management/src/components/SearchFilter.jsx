import "./SearchFilter.css";

function SearchFilter({ searchTerm, setSearchTerm, filterType, setFilterType }) {
  return (
    <div className="search-filter-container">
      <div className="search-wrapper">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder={`Search by ${filterType === 'all' ? 'any field' : filterType}...`}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="filter-wrapper">
        <label className="filter-label">Filter by:</label>
        <select
          className="filter-select"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All Fields</option>
          <option value="id">Employee ID</option>
          <option value="email">Email Address</option>
          <option value="department">Department</option>
        </select>
      </div>
    </div>
  );
}

export default SearchFilter;
