interface CategoryFilterProps {
  value: string;
  onChange: (value: string) => void;
}

const categories = [
  { value: '', label: 'All Categories', icon: '📚' },
  { value: 'basic-training', label: 'Basic Training', icon: '🎯' },
  { value: 'behavior', label: 'Behavior', icon: '🧠' },
  { value: 'health-care', label: 'Health & Care', icon: '🏥' },
  { value: 'nutrition', label: 'Nutrition', icon: '🥘' },
  { value: 'grooming', label: 'Grooming', icon: '✂️' },
  { value: 'exercise', label: 'Exercise', icon: '🏃' },
  { value: 'puppy-care', label: 'Puppy Care', icon: '🐶' },
  { value: 'senior-care', label: 'Senior Care', icon: '👴' },
];

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    >
      {categories.map((category) => (
        <option key={category.value} value={category.value}>
          {category.icon} {category.label}
        </option>
      ))}
    </select>
  );
}
