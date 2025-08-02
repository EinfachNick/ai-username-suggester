import React from 'react';

interface SuggestedThemesProps {
  onSelect: (theme: string) => void;
}

const themes = [
  'Roman Soldier',
  'Viking Warrior',
  'Holy Crusader',
  'Ninja Shadow',
  'Cute Animals',
  'Magical Creatures',
  'Space Explorer',
  'Epic Gamer',
  'Nature Elements',
];

const SuggestedThemes: React.FC<SuggestedThemesProps> = ({ onSelect }) => {
  return (
    <div className="w-full max-w-2xl text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '350ms' }}>
      <h3 className="text-md text-medium-text mb-3">Or try one of these themes:</h3>
      <div className="flex flex-wrap justify-center gap-2">
        {themes.map((theme) => (
          <button
            key={theme}
            onClick={() => onSelect(theme)}
            className="px-4 py-2 bg-dark-card border border-dark-border rounded-full text-sm text-light-text hover:bg-brand-primary/20 hover:border-brand-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-primary"
          >
            {theme}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedThemes;