import React, { useState, useRef, useEffect } from 'react';
import type { Option } from '../data/colorStyles';
import ChevronDownIcon from './icons/ChevronDownIcon';

// This is a local interface, it should not be exported
interface Genre {
    genre: string;
    options: Option[];
}

interface DropdownProps {
  label: string;
  value: string;
  onChange: (newValue: string) => void;
  options: Option[] | Genre[];
  disabled: boolean;
  placeholder?: string;
}

const Dropdown: React.FC<DropdownProps> = ({ label, value, onChange, options, disabled, placeholder = 'Standard' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isGrouped = options.length > 0 && 'genre' in options[0];

  const allOptions: Option[] = isGrouped 
    ? (options as Genre[]).flatMap(g => g.options) 
    : (options as Option[]);

  const selectedOption = allOptions.find(opt => opt.name === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSelect = (optionName: string) => {
    onChange(optionName);
    setIsOpen(false);
    setSearchTerm(''); // Reset search on select
  };

  const toggleDropdown = () => {
    if (!disabled) {
        if (!isOpen) {
            setSearchTerm(''); // Reset search when opening
        }
        setIsOpen(!isOpen);
    }
  };

  const filteredOptions = React.useMemo(() => {
    if (!searchTerm.trim()) {
      return options;
    }

    const lowercasedFilter = searchTerm.toLowerCase();

    if (isGrouped) {
      return (options as Genre[])
        .map(group => ({
          ...group,
          options: group.options.filter(
            option =>
              option.name.toLowerCase().includes(lowercasedFilter) ||
              option.description.toLowerCase().includes(lowercasedFilter)
          ),
        }))
        .filter(group => group.options.length > 0);
    } else {
      return (options as Option[]).filter(
        option =>
          option.name.toLowerCase().includes(lowercasedFilter) ||
          option.description.toLowerCase().includes(lowercasedFilter)
      );
    }
  }, [searchTerm, options, isGrouped]);

  const hasResults = isGrouped
    ? (filteredOptions as Genre[]).some(g => g.options.length > 0)
    : filteredOptions.length > 0;

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="block text-sm font-medium text-gray-300 mb-1">
        {label}
      </label>
      <button
        type="button"
        onClick={toggleDropdown}
        disabled={disabled}
        className="w-full p-2 bg-gray-800/50 border border-gray-600 rounded-md flex justify-between items-center text-left focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-50 disabled:cursor-not-allowed h-[42px]"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={`truncate ${value ? 'text-white' : 'text-gray-400'}`}>
          {selectedOption?.name || placeholder}
        </span>
        <ChevronDownIcon className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${isOpen ? 'transform rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div
          className="absolute z-30 mt-1 w-full bg-gray-900 border border-gray-700 rounded-md shadow-lg max-h-80 flex flex-col animate-fade-in"
        >
          {allOptions.length > 10 && (
            <div className="p-2 border-b border-gray-700 sticky top-0 bg-gray-900 z-10">
              <input
                type="text"
                placeholder="Suchen..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="w-full p-2 bg-gray-800/80 border border-gray-600 rounded-md focus:ring-amber-500 focus:border-amber-500 text-sm"
                autoFocus
              />
            </div>
          )}
          <ul
            className="flex-grow overflow-y-auto"
            role="listbox"
          >
            <li
                key="default-option"
                onClick={() => handleSelect('')}
                className="px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 cursor-pointer"
                role="option"
                aria-selected={!value}
            >
                {placeholder}
            </li>
            {isGrouped ? (
              (filteredOptions as Genre[]).map(group => (
                <React.Fragment key={group.genre}>
                  <li className="px-4 py-2 text-xs font-bold text-gray-400 uppercase select-none tracking-wider sticky top-0 bg-gray-900">
                    {group.genre}
                  </li>
                  {group.options.map(opt => (
                    <li
                      key={opt.name}
                      onClick={() => handleSelect(opt.name)}
                      className={`px-4 py-2 text-sm hover:bg-gray-700 cursor-pointer pl-6 ${value === opt.name ? 'bg-amber-600/50 text-white' : 'text-gray-300'}`}
                      role="option"
                      aria-selected={value === opt.name}
                      title={opt.description}
                    >
                      {opt.name}
                    </li>
                  ))}
                </React.Fragment>
              ))
            ) : (
              (filteredOptions as Option[]).map((opt) => (
                  <li
                    key={opt.name}
                    onClick={() => handleSelect(opt.name)}
                    className={`px-4 py-2 text-sm hover:bg-gray-700 cursor-pointer ${value === opt.name ? 'bg-amber-600/50 text-white' : 'text-gray-300'}`}
                    role="option"
                    aria-selected={value === opt.name}
                    title={opt.description}
                  >
                    {opt.name}
                  </li>
              ))
            )}
            {!hasResults && (
                <li className="px-4 py-3 text-sm text-gray-500 text-center">Keine Ergebnisse gefunden.</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Dropdown;