
import React from 'react';
import LoadingSpinner from './LoadingSpinner';
import { SparklesIcon } from './icons';

interface UsernameInputProps {
  theme: string;
  setTheme: (theme: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const UsernameInput: React.FC<UsernameInputProps> = ({ theme, setTheme, onGenerate, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoading) {
      onGenerate();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-2xl mt-4">
      <input
        type="text"
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        placeholder="e.g., cyberpunk hacker, mystical forest, space pirate"
        className="w-full px-5 py-3 bg-dark-card border-2 border-dark-border rounded-full text-light-text placeholder-medium-text focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all duration-300 shadow-md"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading || !theme.trim()}
        className="w-full sm:w-auto flex-shrink-0 flex items-center justify-center gap-2 px-8 py-3 bg-brand-primary text-dark-bg font-bold rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-brand-secondary animate-subtle-pulse"
      >
        {isLoading ? (
          <>
            <LoadingSpinner />
            <span>Generating...</span>
          </>
        ) : (
          <>
            <SparklesIcon />
            <span>Generate</span>
          </>
        )}
      </button>
    </form>
  );
};

export default UsernameInput;