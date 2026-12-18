import type { Category } from '../data/destinations';

export type Filter = 'All' | Category;

const FILTERS: readonly Filter[] = ['All', 'City', 'Coast', 'History', 'Mountains'];

interface DestinationFilterProps {
  filter: Filter;
  onChange: (filter: Filter) => void;
}

export default function DestinationFilter({ filter, onChange }: DestinationFilterProps) {
  return (
    <div className="filter" role="group" aria-label="Filter destinations by type">
      {FILTERS.map((choice) => (
        <button
          key={choice}
          type="button"
          className={choice === filter ? 'filter__button filter__button--selected' : 'filter__button'}
          aria-pressed={choice === filter}
          onClick={() => onChange(choice)}
        >
          {choice}
        </button>
      ))}
    </div>
  );
}
