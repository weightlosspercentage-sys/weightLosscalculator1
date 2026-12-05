import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Search,
  X,
  Calculator,
  BookOpen,
  HelpCircle,
  ArrowRight,
  CornerDownLeft
} from 'lucide-react';
import { searchTools, SearchableToolItem, ALL_SEARCHABLE_TOOLS } from '../utils/toolSearch';
import { LOCALE_TRANSLATIONS } from '../data/localeStrings';

interface TopToolSearchBarProps {
  onSelectTool: (tool: SearchableToolItem) => void;
  query?: string;
  onQueryChange?: (q: string) => void;
  locale?: string;
}

const QUICK_FILTERS = [
  { label: 'Newborn', query: 'Newborn' },
  { label: 'Water Fast & OMAD', query: 'Water Fast' },
  { label: 'GLP-1 / Ozempic', query: 'GLP-1' },
  { label: 'BMR & TDEE', query: 'BMR' },
  { label: 'Bariatric & Sleeve', query: 'Gastric' },
  { label: 'Subway & McDonald’s', query: 'Subway' }
];

export const TopToolSearchBar: React.FC<TopToolSearchBarProps> = ({
  onSelectTool,
  query: controlledQuery,
  onQueryChange,
  locale = 'en'
}) => {
  const t = LOCALE_TRANSLATIONS[locale] || LOCALE_TRANSLATIONS.en;
  const [internalQuery, setInternalQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const query = controlledQuery !== undefined ? controlledQuery : internalQuery;
  const setQuery = (val: string) => {
    if (onQueryChange) onQueryChange(val);
    setInternalQuery(val);
  };

  const results = useMemo(() => searchTools(query), [query]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Global keyboard shortcut: Cmd/Ctrl + K or '/' (when not focused in an input)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTypingInField =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      } else if (e.key === '/' && !isTypingInField) {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const handleSelect = (tool: SearchableToolItem) => {
    setIsOpen(false);
    onSelectTool(tool);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      setHighlightedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        return;
      }
      setHighlightedIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter') {
      if (isOpen && results[highlightedIndex]) {
        e.preventDefault();
        handleSelect(results[highlightedIndex]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
    }
  };

  const getCategoryIcon = (category: SearchableToolItem['category']) => {
    if (category === 'Calculator') {
      return <Calculator className="w-4 h-4 shrink-0 text-[#666666] dark:text-[#a3a3a3]" strokeWidth={1.75} />;
    }
    if (category === 'FAQ & Reference') {
      return <HelpCircle className="w-4 h-4 shrink-0 text-[#666666] dark:text-[#a3a3a3]" strokeWidth={1.75} />;
    }
    return <BookOpen className="w-4 h-4 shrink-0 text-[#666666] dark:text-[#a3a3a3]" strokeWidth={1.75} />;
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Search Input Bar */}
      <div
        className={`relative flex items-center w-full rounded-[10px] border transition-colors duration-150 bg-[#f5f5f5] dark:bg-[#231f20] ${
          isOpen
            ? 'border-[#231f20] dark:border-[#d4d4d4] bg-white dark:bg-[#231f20]'
            : 'border-[#e5e5e5] dark:border-[#333333] hover:border-[#d4d4d4] dark:hover:border-[#525252]'
        }`}
      >
        <Search
          className="w-4 h-4 ml-3 text-[#666666] dark:text-[#a3a3a3] shrink-0 pointer-events-none"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          id="top-calculator-search"
          type="search"
          role="combobox"
          aria-expanded={isOpen}
          aria-controls="calculator-search-results"
          aria-autocomplete="list"
          aria-label={`Search ${ALL_SEARCHABLE_TOOLS.length} calculators and clinical guides`}
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={t.searchPlaceholder}
          className="w-full py-2 pl-2 pr-16 bg-transparent text-xs sm:text-sm font-normal text-[#231f20] dark:text-[#ffffff] placeholder:text-[#666666] dark:placeholder:text-[#a3a3a3] focus:outline-none"
        />

        <div className="absolute right-2 flex items-center gap-1">
          {query ? (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
                setIsOpen(true);
              }}
              aria-label="Clear search query"
              className="p-1 rounded-lg text-[#666666] hover:text-[#231f20] dark:hover:text-[#ffffff] hover:bg-[#e5e5e5]/60 dark:hover:bg-[#333333] transition-colors duration-150 cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.75} />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[11px] font-medium text-[#666666] dark:text-[#a3a3a3] bg-white dark:bg-[#231f20] border border-[#e5e5e5] dark:border-[#333333] rounded-md select-none"
            >
              /
            </kbd>
          )}
        </div>
      </div>

      {/* Results Dropdown Panel */}
      {isOpen && (
        <div
          id="calculator-search-results"
          role="listbox"
          aria-label="Available calculators and clinical guides"
          className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#231f20] rounded-xl border border-[#e5e5e5] dark:border-[#333333] shadow-sm z-50 overflow-hidden"
        >
          {/* Header & Quick Filter Chips */}
          <div className="px-4 py-3 bg-[#ffffff] dark:bg-[#000000] border-b border-[#eeeeee] dark:border-[#262626] flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-medium text-[#666666] dark:text-[#d4d4d4] tabular-nums">
              {query.trim()
                ? `Matching tools (${results.length} of ${ALL_SEARCHABLE_TOOLS.length})`
                : `All ${ALL_SEARCHABLE_TOOLS.length} calculators and guides`}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {QUICK_FILTERS.map((chip) => {
                const isChipActive = query.trim().toLowerCase() === chip.query.toLowerCase();
                return (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => {
                      setQuery(isChipActive ? '' : chip.query);
                      inputRef.current?.focus();
                    }}
                    className={`px-2 py-1 rounded-lg text-xs font-medium border transition-colors duration-150 cursor-pointer ${
                      isChipActive
                        ? 'bg-[#231f20] text-[#ffffff] border-[#231f20] dark:bg-[#ffffff] dark:text-[#231f20] dark:border-[#ffffff]'
                        : 'bg-white dark:bg-[#231f20] text-[#666666] dark:text-[#d4d4d4] border-[#e5e5e5] dark:border-[#333333] hover:border-[#231f20] dark:hover:border-[#d4d4d4] hover:text-[#231f20] dark:hover:text-[#ffffff]'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable List of Matching Calculators & Guides */}
          {results.length > 0 ? (
            <ul className="max-h-80 overflow-y-auto divide-y divide-[#eeeeee] dark:divide-[#262626] p-2">
              {results.map((item, idx) => {
                const isHighlighted = idx === highlightedIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isHighlighted}>
                    <button
                      type="button"
                      onMouseEnter={() => setHighlightedIndex(idx)}
                      onClick={() => handleSelect(item)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg flex items-start justify-between gap-3 transition-colors duration-150 cursor-pointer ${
                        isHighlighted
                          ? 'bg-[#f5f5f5] dark:bg-[#231f20]'
                          : 'hover:bg-[#ffffff] dark:hover:bg-[#231f20]/60'
                      }`}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {getCategoryIcon(item.category)}
                          <span className="text-xs sm:text-sm font-medium text-[#231f20] dark:text-[#ffffff]">
                            {item.title}
                          </span>
                          <span className="text-xs text-[#666666] dark:text-[#a3a3a3]">
                            · {item.category}
                          </span>
                          {item.matchedKeyword && (
                            <span className="text-[11px] text-[#666666] dark:text-[#d4d4d4]">
                              · Matches: {item.matchedKeyword}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#666666] dark:text-[#d4d4d4] line-clamp-1 pl-6">
                          {item.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 text-xs font-medium text-[#666666] dark:text-[#d4d4d4] shrink-0 self-center">
                        <span className="hidden sm:inline">Open</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="p-6 text-center space-y-2">
              <p className="text-sm font-medium text-[#231f20] dark:text-[#ffffff]">
                No calculator or guide matched “{query}”
              </p>
              <p className="text-xs text-[#666666] dark:text-[#d4d4d4]">
                Try searching for Newborn, Water Fast, GLP-1, BMR, TDEE, Keto, Gastric Bypass, or Subway.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-2 inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium bg-[#231f20] text-[#ffffff] dark:bg-[#ffffff] dark:text-[#231f20] hover:opacity-90 transition-opacity duration-150 cursor-pointer"
              >
                Show all {ALL_SEARCHABLE_TOOLS.length} calculators and guides
              </button>
            </div>
          )}

          {/* Footer Keyboard Hint */}
          <div className="px-4 py-2 bg-[#ffffff] dark:bg-[#000000] border-t border-[#eeeeee] dark:border-[#262626] flex items-center justify-between text-xs text-[#666666] dark:text-[#a3a3a3]">
            <span className="flex items-center gap-2">
              <CornerDownLeft className="w-4 h-4" strokeWidth={1.75} />
              <span>Press Enter to jump directly to the selected calculator or guide</span>
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="font-medium text-[#666666] dark:text-[#d4d4d4] hover:text-[#231f20] dark:hover:text-[#ffffff] cursor-pointer"
            >
              Close (Esc)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
