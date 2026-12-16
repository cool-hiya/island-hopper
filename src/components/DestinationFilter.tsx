import { FILTERS, type Filter } from '../lib/filter';

interface DestinationFilterProps {
  selected: Filter;
  onSelect: (filter: Filter) => void;
}

export default function DestinationFilter({ selected, onSelect }: DestinationFilterProps) {
  return (
    <div className="filter" role="group" aria-label="Filter destinations by type">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          className="button filter__choice"
          aria-pressed={filter === selected}
          onClick={() => onSelect(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
