import { FiRefreshCw, FiSearch } from 'react-icons/fi';
import Button from './Button.jsx';

export default function Filters({ filters, updateFilter, resetFilters, categories = [], showType = false }) {
  return (
    <div className="filters">
      <label className="search-field"><FiSearch /><input placeholder="Search records" value={filters.search} onChange={(e) => updateFilter('search', e.target.value)} /></label>
      <select value={filters.category} onChange={(e) => updateFilter('category', e.target.value)}>
        <option>All</option>
        {categories.map((category) => <option key={category}>{category}</option>)}
      </select>
      {showType && <select value={filters.type} onChange={(e) => updateFilter('type', e.target.value)}><option>All</option><option>Income</option><option>Expense</option></select>}
      <input type="number" placeholder="Min" value={filters.min} onChange={(e) => updateFilter('min', e.target.value)} />
      <input type="number" placeholder="Max" value={filters.max} onChange={(e) => updateFilter('max', e.target.value)} />
      <input type="date" value={filters.from} onChange={(e) => updateFilter('from', e.target.value)} />
      <input type="date" value={filters.to} onChange={(e) => updateFilter('to', e.target.value)} />
      <Button type="button" variant="ghost" onClick={resetFilters} icon={<FiRefreshCw />}>Reset</Button>
    </div>
  );
}
