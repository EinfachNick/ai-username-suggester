
import React from 'react';

interface StyleSelectorProps {
  selectedStyles: string[];
  onToggle: (style: string) => void;
  isLoading: boolean;
  isDictionaryWordDisabled?: boolean;
}

export const styles = ['Default', 'CamelCase', 'All Uppercase', 'All Lowercase', 'Underscored', 'Leet Speak', 'Alliterative', 'One-Word', 'Dictionary-Word', 'Vowels to X', 'Vowels to Q', '-fied Ending'];

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyles, onToggle, isLoading, isDictionaryWordDisabled = false }) => {
  return (
    <div className="w-full max-w-2xl text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
      <h3 className="text-md text-medium-text mb-3">Choose a style (or multiple):</h3>
      <div className="flex flex-wrap justify-center gap-2">
        {styles.map((style) => {
          const isDisabled = isLoading || (style === 'Dictionary-Word' && isDictionaryWordDisabled);
          return (
            <button
              key={style}
              onClick={() => onToggle(style)}
              disabled={isDisabled}
              title={style === 'Dictionary-Word' && isDictionaryWordDisabled ? 'Dictionary-Word style cannot be used with multiple languages.' : ''}
              className={`px-4 py-2 border rounded-full text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-brand-primary disabled:opacity-50 disabled:cursor-not-allowed
                ${selectedStyles.includes(style)
                  ? 'bg-brand-primary text-dark-bg border-brand-primary font-bold'
                  : 'bg-dark-card border-dark-border text-light-text hover:bg-brand-primary/20 hover:border-brand-primary'
                }
                ${isDisabled ? 'cursor-not-allowed' : ''}
              `}
            >
              {style}
            </button>
          )
        })}
      </div>
    </div>
  );
};

export default StyleSelector;
