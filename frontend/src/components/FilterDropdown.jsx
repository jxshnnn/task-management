import { Filter } from 'lucide-react';
import { TASK_STATUS } from '../utils/constants.js';

function FilterDropdown({ value, onChange }) {
  const options = [
    { label: 'All Tasks', value: TASK_STATUS.ALL },
    { label: 'Pending', value: TASK_STATUS.PENDING },
    { label: 'Completed', value: TASK_STATUS.COMPLETED },
  ];

  return (
    <div className="relative flex items-center gap-2">
      <Filter size={16} className="text-gray-400" />
      <select
        id="filter-status"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input-field py-2 pl-2 pr-8 appearance-none cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default FilterDropdown;
