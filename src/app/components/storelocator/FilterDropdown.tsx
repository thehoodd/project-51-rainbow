'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './FilterDropdown.module.css';

export interface DropdownOption {
  value: string;
  label: string;
}

export interface FilterDropdownProps {
  id: string;
  labelId: string;
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function FilterDropdown({
  id,
  labelId,
  value,
  options,
  onChange,
  isOpen,
  onOpenChange,
}: FilterDropdownProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeBufferRef = useRef('');
  const typeTimerRef = useRef<number | null>(null);

  const selectedIndex = Math.max(
    0,
    options.findIndex((opt) => opt.value === value)
  );
  const [highlightedIndex, setHighlightedIndex] = useState(selectedIndex);
  const activeIndex = highlightedIndex < options.length ? highlightedIndex : selectedIndex;

  const selectedOption = options[selectedIndex] ?? options[0];
  const listboxId = `${id}-listbox`;
  const valueId = `${id}-value`;

  const openMenu = () => {
    setHighlightedIndex(selectedIndex);
    onOpenChange(true);
  };

  // Close on outside pointerdown
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        onOpenChange(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen, onOpenChange]);

  // Keep highlighted option visible inside scrollable menu
  useEffect(() => {
    if (!isOpen || !listRef.current) return;
    const activeEl = listRef.current.children[activeIndex] as HTMLElement | undefined;
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, activeIndex]);

  useEffect(() => {
    return () => {
      if (typeTimerRef.current !== null) {
        window.clearTimeout(typeTimerRef.current);
      }
    };
  }, []);

  const selectIndex = (index: number) => {
    const opt = options[index];
    if (!opt) return;
    onChange(opt.value);
    onOpenChange(false);
    triggerRef.current?.focus();
  };

  const handleTypeAhead = (char: string) => {
    if (options.length === 0) return;

    const lower = char.toLowerCase();
    const prevBuffer = typeBufferRef.current;
    const nextBuffer = prevBuffer === lower ? lower : prevBuffer + lower;
    typeBufferRef.current = nextBuffer;

    if (typeTimerRef.current !== null) {
      window.clearTimeout(typeTimerRef.current);
    }
    typeTimerRef.current = window.setTimeout(() => {
      typeBufferRef.current = '';
      typeTimerRef.current = null;
    }, 500);

    // Search forward from current highlight when repeating same letter, else match prefix
    const baseIndex = isOpen ? activeIndex : selectedIndex;
    const startOffset = prevBuffer === lower ? baseIndex + 1 : 0;
    let found = -1;
    for (let i = 0; i < options.length; i++) {
      const idx = (startOffset + i) % options.length;
      if (options[idx].label.toLowerCase().startsWith(nextBuffer)) {
        found = idx;
        break;
      }
    }

    if (found === -1 && nextBuffer.length > 1) {
      typeBufferRef.current = lower;
      for (let i = 0; i < options.length; i++) {
        const idx = (baseIndex + 1 + i) % options.length;
        if (options[idx].label.toLowerCase().startsWith(lower)) {
          found = idx;
          break;
        }
      }
    }

    if (found !== -1) {
      setHighlightedIndex(found);
      if (!isOpen) {
        onOpenChange(true);
      }
    }
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (!isOpen) {
          openMenu();
        } else if (options.length > 0) {
          setHighlightedIndex((activeIndex + 1) % options.length);
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (!isOpen) {
          openMenu();
        } else if (options.length > 0) {
          setHighlightedIndex((activeIndex - 1 + options.length) % options.length);
        }
        break;
      case 'Home':
        if (isOpen && options.length > 0) {
          e.preventDefault();
          setHighlightedIndex(0);
        }
        break;
      case 'End':
        if (isOpen && options.length > 0) {
          e.preventDefault();
          setHighlightedIndex(options.length - 1);
        }
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (!isOpen) {
          openMenu();
        } else {
          selectIndex(activeIndex);
        }
        break;
      case 'Escape':
        if (isOpen) {
          e.preventDefault();
          onOpenChange(false);
        }
        break;
      case 'Tab':
        if (isOpen) {
          onOpenChange(false);
        }
        break;
      default:
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          handleTypeAhead(e.key);
        }
        break;
    }
  };

  return (
    <div ref={rootRef} className={styles.dropdown}>
      <button
        ref={triggerRef}
        type="button"
        id={id}
        role="combobox"
        aria-labelledby={`${labelId} ${valueId}`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-activedescendant={
          isOpen && options[activeIndex] ? `${id}-opt-${activeIndex}` : undefined
        }
        onClick={() => (isOpen ? onOpenChange(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={`${styles.trigger} ${isOpen ? styles.triggerOpen : ''}`}
      >
        <span id={valueId} className={styles.valueText}>
          {selectedOption?.label ?? ''}
        </span>
        <svg
          className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className={styles.menu}
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === activeIndex;

            return (
              <li
                key={opt.value}
                id={`${id}-opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                data-highlighted={isHighlighted ? 'true' : undefined}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => selectIndex(idx)}
                className={`${styles.option} ${isSelected ? styles.optionSelected : ''} ${
                  isHighlighted ? styles.optionHighlighted : ''
                }`}
              >
                <span className={styles.optionLabel}>{opt.label}</span>
                {isSelected && (
                  <span className={styles.checkMark} aria-hidden="true">
                    ✓
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
