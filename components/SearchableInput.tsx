import React, { useState, useEffect, useRef } from 'react';

interface SearchableInputProps<T> {
  placeholder: string;
  data: T[];
  onSelect: (item: T | null) => void;
  displayKey: keyof T;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const SearchableInput = <T extends {id: string}>({ placeholder, data, onSelect, displayKey, value, onChange }: SearchableInputProps<T>) => {
  const [suggestions, setSuggestions] = useState<T[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e);
    onSelect(null);
    const inputValue = e.target.value;
    if (inputValue.length > 0) {
      const filteredData = data.filter(item =>
        String(item[displayKey]).toLowerCase().includes(inputValue.toLowerCase())
      );
      setSuggestions(filteredData.slice(0, 10)); // Limit suggestions
    } else {
      setSuggestions([]);
    }
  };

  const handleSelectSuggestion = (item: T) => {
    const syntheticEvent = {
        target: { value: String(item[displayKey]) }
    } as React.ChangeEvent<HTMLInputElement>;
    onChange(syntheticEvent);
    onSelect(item);
    setSuggestions([]);
    setIsFocused(false);
  };

  return (
    <div className="relative w-full" ref={wrapperRef}>
      <input
        type="text"
        value={value}
        onChange={handleInputChange}
        onFocus={() => setIsFocused(true)}
        placeholder={placeholder}
        className="w-full px-4 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition"
      />
      {isFocused && value.length > 0 && suggestions.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-auto">
          {suggestions.map((item) => (
            <li
              key={item.id}
              onClick={() => handleSelectSuggestion(item)}
              className="px-4 py-2 cursor-pointer hover:bg-indigo-50 text-slate-700"
            >
              {String(item[displayKey])}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchableInput;