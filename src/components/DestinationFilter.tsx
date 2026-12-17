import type { DestinationFilter as Filter } from '../data/destinations';

interface DestinationFilterProps {
  options: readonly Filter[];
  selected: Filter;
  onSelect: (filter: Filter) => void;
}

export default function DestinationFilter({ options, selected, onSelect }: DestinationFilterProps) {
  return (
    <div className="filter" role="group" aria-label="Filter destinations by type">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={option === selected ? 'filter__button filter__button--selected' : 'filter__button'}
          aria-pressed={option === selected}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
