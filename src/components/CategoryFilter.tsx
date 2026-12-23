import { CATEGORY_CHOICES, type CategoryChoice } from '../lib/filter';

interface CategoryFilterProps {
  chosen: CategoryChoice;
  onChoose: (choice: CategoryChoice) => void;
}

export default function CategoryFilter({ chosen, onChoose }: CategoryFilterProps) {
  return (
    <div className="filter" role="group" aria-label="Filter by category">
      {CATEGORY_CHOICES.map((choice) => (
        <button
          key={choice}
          type="button"
          className="button filter__option"
          aria-pressed={choice === chosen}
          onClick={() => onChoose(choice)}
        >
          {choice}
        </button>
      ))}
    </div>
  );
}
