
import React from 'react';
import { Language, languages } from '../types';

interface LanguageSelectorProps {
  selectedLanguages: Language[];
  onToggle: (language: Language) => void;
  isLoading: boolean;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedLanguages, onToggle, isLoading }) => {
  return (
    <div className="w-full max-w-4xl text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
      <h3 className="text-md text-medium-text mb-3">Select up to 2 languages (select a second to combine):</h3>
      <div className="flex flex-wrap justify-center gap-2">
        {languages.map((lang) => {
          const isSelected = selectedLanguages.includes(lang);
          return (
            <button
              key={lang}
              onClick={() => onToggle(lang)}
              disabled={isLoading}
              className={`px-4 py-2 border rounded-full text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-brand-primary disabled:opacity-50 disabled:cursor-not-allowed
                ${isSelected
                  ? 'bg-brand-primary text-dark-bg border-brand-primary font-bold'
                  : 'bg-dark-card border-dark-border text-light-text hover:bg-brand-primary/20 hover:border-brand-primary'
                }`}
            >
              {lang}
            </button>
          )
        })}
      </div>
    </div>
  );
};

export default LanguageSelector;
