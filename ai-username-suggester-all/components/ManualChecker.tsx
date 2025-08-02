import React from 'react';
import LoadingSpinner from './LoadingSpinner';
import { SearchIcon, SparklesIcon } from './icons';

interface ManualCheckerProps {
  username: string;
  setUsername: (username: string) => void;
  onCheck: () => void;
  onSuggestSimilar: () => void;
  isChecking: boolean;
  isSuggesting: boolean;
  error: string | null;
}

const ManualChecker: React.FC<ManualCheckerProps> = ({ username, setUsername, onCheck, onSuggestSimilar, isChecking, isSuggesting, error }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isChecking && !isSuggesting) {
      onCheck();
    }
  };

  const isAnyLoading = isChecking || isSuggesting;

  return (
    <div className="w-full max-w-4xl mt-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
      <h3 className="text-lg font-bold text-center mb-4">Check or Get Ideas for a Username</h3>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full">
        <div className="w-full">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter a username, e.g., ShadowDragon"
            className="w-full px-5 py-3 bg-dark-card border-2 border-dark-border rounded-full text-light-text placeholder-medium-text focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all duration-300 shadow-md"
            disabled={isAnyLoading}
            aria-label="Enter a username to check or get suggestions for"
          />
           {error && (
            <p className="text-red-400 text-center sm:text-left text-sm mt-2 px-2">{error}</p>
          )}
        </div>
        <div className="flex w-full sm:w-auto flex-shrink-0 gap-2">
          <button
            type="submit"
            disabled={isAnyLoading || !username.trim()}
            className="w-1/2 sm:w-auto flex-shrink-0 flex items-center justify-center gap-2 px-6 py-3 bg-brand-secondary text-dark-bg font-bold rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-brand-primary"
          >
            {isChecking ? (
              <>
                <LoadingSpinner />
                <span>Checking...</span>
              </>
            ) : (
              <>
                <SearchIcon className="h-5 w-5" />
                <span>Check</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onSuggestSimilar}
            disabled={isAnyLoading || !username.trim()}
            className="w-1/2 sm:w-auto flex-shrink-0 flex items-center justify-center gap-2 px-6 py-3 bg-brand-primary text-dark-bg font-bold rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-brand-secondary"
          >
            {isSuggesting ? (
              <>
                <LoadingSpinner />
                <span>Suggesting...</span>
              </>
            ) : (
              <>
                <SparklesIcon />
                <span>Suggest</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ManualChecker;