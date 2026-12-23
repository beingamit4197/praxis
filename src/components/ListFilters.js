import CustomSelect from './CustomSelect';
import GooeyNav from './GooeyNav';

export function FilterPills({ value, onChange, options, label = 'Filter' }) {
  const activeIndex = Math.max(0, options.findIndex(([id]) => id === value));
  return (
    <div className="praxis-gooey-tabs">
      <GooeyNav
        label={label}
        theme="light"
        size="sm"
        frame={false}
        color="#006251"
        activeTextColor="#ffffff"
        colors={['#50D5B7', '#067D68', '#74F5D6']}
        items={options.map(([, text]) => ({ label: text }))}
        activeIndex={activeIndex}
        onChange={(index) => onChange(options[index][0])}
      />
    </div>
  );
}

export function SearchField({ value, onChange, placeholder, label }) {
  return (
    <label className="flex flex-col gap-gutter-xs min-w-[220px] flex-1">
      <span className="sr-only">{label || placeholder}</span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full px-gutter-md py-2.5 rounded-full bg-surface-container-low/80 border border-outline-variant/40 font-body text-body-md text-on-surface"
      />
    </label>
  );
}

export function SelectField({ value, onChange, label, options }) {
  return (
    <div className="min-w-[180px]">
      <CustomSelect value={value} onChange={onChange} label={label} options={options} variant="filter" />
    </div>
  );
}
