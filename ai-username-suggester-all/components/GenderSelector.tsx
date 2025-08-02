
import React from 'react';
import { Gender } from '../types';

interface GenderSelectorProps {
  selectedGender: Gender;
  onSelect: (gender: Gender) => void;
  isLoading: boolean;
}

const genders: Gender[] = ['Default', 'Masculine', 'Feminine', 'Neutral'];

const GenderSelector: React.FC<GenderSelectorProps> = ({ selectedGender, onSelect, isLoading }) => {
  return (
    <div className="w-full max-w-2xl text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
      <h3 className="text-md text-medium-text mb-3">Select a gender connotation:</h3>
      <div className="flex flex-wrap justify-center gap-2">
        {genders.map((gender) => (
          <button
            key={gender}
            onClick={() => onSelect(gender)}
            disabled={isLoading}
            className={`px-4 py-2 border rounded-full text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-brand-primary disabled:opacity-50 disabled:cursor-not-allowed
              ${selectedGender === gender
                ? 'bg-brand-primary text-dark-bg border-brand-primary font-bold'
                : 'bg-dark-card border-dark-border text-light-text hover:bg-brand-primary/20 hover:border-brand-primary'
              }`}
          >
            {gender}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GenderSelector;