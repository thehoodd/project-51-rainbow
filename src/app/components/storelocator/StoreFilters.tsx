'use client';

import React, { useMemo, useState } from 'react';
import { StoreFilterCriteria } from '@/data/stores';
import FilterDropdown from './FilterDropdown';
import styles from './StoreLocatorPage.module.css';

interface StoreFiltersProps {
  criteria: StoreFilterCriteria;
  onChange: (criteria: StoreFilterCriteria) => void;
  onReset: () => void;
  countries: string[];
  states: string[];
  cities: string[];
  totalCount: number;
}

type DropdownKey = 'country' | 'state' | 'city';

export function StoreFilters({
  criteria,
  onChange,
  onReset,
  countries,
  states,
  cities,
  totalCount,
}: StoreFiltersProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);

  const isFiltered = Boolean(
    (criteria.country && criteria.country !== 'India') ||
    (criteria.state && criteria.state !== 'all') ||
    (criteria.city && criteria.city !== 'all') ||
    (criteria.search && criteria.search.trim() !== '')
  );

  const countryOptions = useMemo(
    () => countries.map((c) => ({ value: c, label: c })),
    [countries]
  );

  const stateOptions = useMemo(
    () => [
      { value: 'all', label: 'All States' },
      ...states.map((st) => ({ value: st, label: st })),
    ],
    [states]
  );

  const cityOptions = useMemo(
    () => [
      { value: 'all', label: 'All Cities' },
      ...cities.map((city) => ({ value: city, label: city })),
    ],
    [cities]
  );

  const handleOpenChange = (key: DropdownKey) => (open: boolean) => {
    setOpenDropdown(open ? key : null);
  };

  return (
    <nav className={styles.filterBar} aria-label="Store locator filters">
      <div className={styles.filterGrid}>
        {/* Search Input */}
        <div className={styles.filterField}>
          <label htmlFor="store-search-input" className={styles.filterLabel}>
            Search Store or Area
          </label>
          <div className={styles.searchInputWrap}>
            <input
              id="store-search-input"
              type="text"
              value={criteria.search || ''}
              onChange={(e) => onChange({ ...criteria, search: e.target.value })}
              placeholder="e.g. Varachha, Vesu, Bardoli..."
              className={styles.searchInput}
              aria-label="Search stores by name, street, or area"
            />
            {criteria.search && (
              <button
                type="button"
                onClick={() => onChange({ ...criteria, search: '' })}
                className={styles.searchClearBtn}
                aria-label="Clear search input"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Country Filter */}
        <div className={styles.filterField}>
          <label id="filter-country-label" htmlFor="filter-country" className={styles.filterLabel}>
            Country
          </label>
          <FilterDropdown
            id="filter-country"
            labelId="filter-country-label"
            value={criteria.country || 'India'}
            options={countryOptions}
            onChange={(nextCountry) =>
              onChange({ ...criteria, country: nextCountry, state: 'all', city: 'all' })
            }
            isOpen={openDropdown === 'country'}
            onOpenChange={handleOpenChange('country')}
          />
        </div>

        {/* State Filter */}
        <div className={styles.filterField}>
          <label id="filter-state-label" htmlFor="filter-state" className={styles.filterLabel}>
            State
          </label>
          <FilterDropdown
            id="filter-state"
            labelId="filter-state-label"
            value={criteria.state || 'all'}
            options={stateOptions}
            onChange={(nextState) =>
              onChange({ ...criteria, state: nextState, city: 'all' })
            }
            isOpen={openDropdown === 'state'}
            onOpenChange={handleOpenChange('state')}
          />
        </div>

        {/* City Filter */}
        <div className={styles.filterField}>
          <label id="filter-city-label" htmlFor="filter-city" className={styles.filterLabel}>
            City / Town
          </label>
          <FilterDropdown
            id="filter-city"
            labelId="filter-city-label"
            value={criteria.city || 'all'}
            options={cityOptions}
            onChange={(nextCity) => onChange({ ...criteria, city: nextCity })}
            isOpen={openDropdown === 'city'}
            onOpenChange={handleOpenChange('city')}
          />
        </div>
      </div>

      {/* Filter Footer Info & Reset */}
      <div className={styles.filterMetaRow}>
        <div className={styles.filterCountBadge} role="status" aria-live="polite">
          <span className={styles.countNumber}>{totalCount}</span>
          <span>{totalCount === 1 ? 'store outlet found' : 'store outlets found'}</span>
        </div>

        {isFiltered && (
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              onReset();
            }}
            className={styles.resetButton}
            aria-label="Reset all search and dropdown filters"
          >
            <span aria-hidden="true">↺</span> Reset Filters
          </button>
        )}
      </div>
    </nav>
  );
}
