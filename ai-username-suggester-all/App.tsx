
import React, { useState, useEffect, useRef } from 'react';
import { Suggestion, Platform, platforms as allPlatforms, AvailabilityStatus, Gender, Language } from './types';
import { generateUsernames } from './services/geminiService';
import { checkAvailability } from './services/availabilityService';
import { platformConstraints } from './services/platformData';
import { transliterate } from './services/transliterationService';
import UsernameInput from './components/UsernameInput';
import SuggestionCard from './components/SuggestionCard';
import SuggestedThemes from './components/SuggestedThemes';
import StyleSelector from './components/StyleSelector';
import GenderSelector from './components/GenderSelector';
import LanguageSelector from './components/LanguageSelector';
import RangeSlider from './components/RangeSlider';
import { SparklesIcon } from './components/icons';
import LoadingSpinner from './components/LoadingSpinner';
import PlatformSelector from './components/PlatformSelector';
import ManualChecker from './components/ManualChecker';
import ManualCheckResult from './components/ManualCheckResult';

const TARGET_SUGGESTION_COUNT = 6;
const TARGET_MORE_SUGGESTIONS = 4;
const GENERATION_BATCH_SIZE = 25;
const MAX_GENERATION_ATTEMPTS = 4;

// Type used internally for scoring candidates before showing them to the user.
type SuggestionCandidate = Suggestion & { availabilityScore: number };

const App: React.FC = () => {
  const [theme, setTheme] = useState<string>('');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [styles, setStyles] = useState<string[]>(['Default']);
  const [gender, setGender] = useState<Gender>('Default');
  const [languages, setLanguages] = useState<Language[]>(['English']);
  const [lengthRange, setLengthRange] = useState<{ min: number; max: number }>({ min: 3, max: 16 });
  const [allAttemptedNames, setAllAttemptedNames] = useState(new Set<string>());
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(['Minecraft']);
  const [sliderBounds, setSliderBounds] = useState({ min: 3, max: 16 });

  // State for manual username checker
  const [manualUsername, setManualUsername] = useState('');
  const [manualCheckResult, setManualCheckResult] = useState<{ username: string; statuses: Record<string, AvailabilityStatus>; } | null>(null);
  const [isCheckingManual, setIsCheckingManual] = useState(false);
  const [manualCheckError, setManualCheckError] = useState<string | null>(null);

  // Ref for auto-scrolling
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const manualCheckerRef = useRef<HTMLDivElement>(null); // Ref for manual check section
  const scrollOnLoad = useRef(false);

  useEffect(() => {
    if (scrollOnLoad.current && suggestions.length > 0) {
      resultsContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      scrollOnLoad.current = false;
    }
  }, [suggestions]);

  useEffect(() => {
    if (selectedPlatforms.length === 0) {
      setSliderBounds({ min: 1, max: 30 });
      return;
    }

    const minLengths = selectedPlatforms.map(p => platformConstraints[p].min);
    const maxLengths = selectedPlatforms.map(p => platformConstraints[p].max);
    const newMin = Math.max(...minLengths, 1);
    const newMax = Math.min(...maxLengths);

    setSliderBounds({ min: newMin, max: newMax });
    setLengthRange(currentRange => ({
      min: Math.max(currentRange.min, newMin),
      max: Math.min(currentRange.max, newMax),
    }));
  }, [selectedPlatforms]);

  useEffect(() => {
    const isUnderscoreSupported = selectedPlatforms.every(p =>
      platformConstraints[p].allowedSpecials.includes('underscore')
    );
    if (styles.includes('Underscored') && !isUnderscoreSupported) {
      setStyles(prev => {
        const newStyles = prev.filter(s => s !== 'Underscored');
        return newStyles.length === 0 ? ['Default'] : newStyles;
      });
    }
  }, [selectedPlatforms, styles]);

  const handlePlatformToggle = (platformToToggle: Platform) => {
    setSelectedPlatforms(prev => {
      const isSelected = prev.includes(platformToToggle);
      let newSelection;
      if (isSelected) {
        if (prev.length === 1) return prev;
        newSelection = prev.filter(p => p !== platformToToggle);
      } else {
        newSelection = [...prev, platformToToggle];
      }
      return newSelection.sort((a, b) => a.localeCompare(b));
    });
  };

  const handleLanguageToggle = (languageToToggle: Language) => {
    setLanguages(prev => {
      const isSelected = prev.includes(languageToToggle);
      let newSelection: Language[];
      if (isSelected) {
        if (prev.length === 1) return prev;
        newSelection = prev.filter(l => l !== languageToToggle);
      } else {
        newSelection = prev.length >= 2 ? [prev[0], languageToToggle] : [...prev, languageToToggle];
      }
      return newSelection.sort((a, b) => a.localeCompare(b));
    });
  };

  const handleStyleToggle = (styleToToggle: string) => {
    setStyles(prevStyles => {
        if (styleToToggle === 'Default') return ['Default'];
        if (styleToToggle === 'Dictionary-Word') {
            return prevStyles.includes('Dictionary-Word') ? ['Default'] : ['Dictionary-Word'];
        }

        let newStyles = prevStyles.filter(s => s !== 'Default' && s !== 'Dictionary-Word');
        const isSelected = newStyles.includes(styleToToggle);

        if (isSelected) {
            newStyles = newStyles.filter(s => s !== styleToToggle);
        } else {
            newStyles.push(styleToToggle);
            const casingGroup = ['CamelCase', 'All Uppercase', 'All Lowercase'];
            const transformGroup = ['Leet Speak', 'Vowels to X', 'Vowels to Q', '-fied Ending'];
            const structureGroup = ['One-Word', 'Underscored'];

            if (casingGroup.includes(styleToToggle)) newStyles = newStyles.filter(s => !casingGroup.includes(s) || s === styleToToggle);
            if (transformGroup.includes(styleToToggle)) newStyles = newStyles.filter(s => !transformGroup.includes(s) || s === styleToToggle);
            if (structureGroup.includes(styleToToggle)) newStyles = newStyles.filter(s => !structureGroup.includes(s) || s === styleToToggle);
            if (styleToToggle === 'One-Word') newStyles = newStyles.filter(s => s !== 'CamelCase');
            if (styleToToggle === 'CamelCase') newStyles = newStyles.filter(s => s !== 'One-Word');
        }

        return newStyles.length === 0 ? ['Default'] : newStyles;
    });
  };

  const performGeneration = async (
    themeToUse: string,
    targetCount: number
  ): Promise<{ newSuggestions: Suggestion[], error?: string }> => {
    let attempts = 0;
    let candidates: SuggestionCandidate[] = [];
    const localAttemptedNames = new Set(allAttemptedNames);

    const requiresLatinization = selectedPlatforms.length > 0 && selectedPlatforms.some(p => !platformConstraints[p].supportsSpecialChars);
    const specialCharMap = { 'underscore': '_', 'period': '.', 'hyphen': '-' };
    type SpecialChar = keyof typeof specialCharMap;
    let characterConstraintPrompt = "Usernames must ONLY contain letters.";

    if (selectedPlatforms.length > 0) {
      const commonSpecialChars = selectedPlatforms.map(p => platformConstraints[p].allowedSpecials).reduce((a, b) => a.filter(c => b.includes(c)));
      const requiresStartingLetter = selectedPlatforms.some(p => platformConstraints[p].mustStartWithLetter);
      const specialRules = [...new Set(selectedPlatforms.map(p => platformConstraints[p].specialRuleDescription).filter(Boolean))];
      if (commonSpecialChars.length > 0) characterConstraintPrompt = `Usernames must ONLY contain letters and these symbols: ${commonSpecialChars.map(c => specialCharMap[c]).join('')}.`;
      if (requiresStartingLetter) characterConstraintPrompt += " All usernames must start with a letter.";
      if (specialRules.length > 0) characterConstraintPrompt += ` Note these rules: ${specialRules.join(' ')}`;
    }

    while (attempts < MAX_GENERATION_ATTEMPTS && candidates.length < targetCount * 5) {
      attempts++;
      const batchSize = Math.max(GENERATION_BATCH_SIZE, targetCount * 3);
      const potentialNames = await generateUsernames(themeToUse, batchSize, styles, gender, languages, lengthRange, characterConstraintPrompt, requiresLatinization);

      const batchPromises = potentialNames.map(async (rawName) => {
        if (!rawName) return null;
        let processedName = rawName;
        if (styles.includes('CamelCase') && rawName.includes('§')) {
          processedName = rawName.split('§').filter(Boolean).map(part => {
            const transliteratedPart = requiresLatinization ? transliterate(part, { lower: false }) : part;
            return transliteratedPart ? transliteratedPart.charAt(0).toUpperCase() + transliteratedPart.slice(1) : '';
          }).join('');
        } else if (requiresLatinization) {
          processedName = transliterate(rawName);
        }
        
        if (styles.includes('One-Word') || styles.includes('Dictionary-Word')) processedName = processedName.replace(/[^\p{L}]/gu, '');
        else if (requiresLatinization) processedName = processedName.replace(/[^a-zA-Z0-9_.-]/g, '');
        else processedName = processedName.replace(/[^\p{L}\p{N}_.-]/gu, '');

        if (styles.includes('-fied Ending') && processedName.length > 0) processedName += 'aeiou'.includes(processedName.slice(-1).toLowerCase()) ? 'fied' : 'ified';
        if (styles.includes('Leet Speak')) processedName = processedName.replace(/a/gi, '4').replace(/e/gi, '3').replace(/o/gi, '0').replace(/s/gi, '5').replace(/t/gi, '7').replace(/l/gi, '1');
        if (styles.includes('Vowels to X')) processedName = processedName.replace(/[aeiouAEIOU]/g, 'x');
        if (styles.includes('Vowels to Q')) processedName = processedName.replace(/[aeiouAEIOU]/g, 'q');
        if (styles.includes('All Uppercase')) processedName = processedName.toUpperCase();
        else if (['All Lowercase', 'One-Word', 'Dictionary-Word', 'Leet Speak', 'Vowels to X', 'Vowels to Q'].some(s => styles.includes(s))) processedName = processedName.toLowerCase();

        const finalName = processedName;
        if (finalName.length < lengthRange.min || finalName.length > lengthRange.max || localAttemptedNames.has(finalName)) return null;
        localAttemptedNames.add(finalName);
        
        const statusPromises = selectedPlatforms.map(async (platform) => {
          try {
            const isAvailable = await checkAvailability(finalName, platform);
            return { platform, status: isAvailable ? 'available' : 'taken' as AvailabilityStatus };
          } catch (e) {
            return { platform, status: (e instanceof Error && e.message.startsWith('Invalid format')) ? 'invalid' : 'error' as AvailabilityStatus };
          }
        });
        const results = await Promise.all(statusPromises);

        const statuses: Record<string, AvailabilityStatus> = {};
        let availabilityScore = 0;
        if (results.some(res => res.status === 'invalid')) return null;

        for (const res of results) {
          statuses[res.platform] = res.status;
          if (res.status === 'available') availabilityScore++;
        }
        return { id: crypto.randomUUID(), name: finalName, statuses, availabilityScore };
      });

      const newCandidates = (await Promise.all(batchPromises)).filter(Boolean) as SuggestionCandidate[];
      candidates.push(...newCandidates);
    }
    
    candidates.sort((a, b) => b.availabilityScore - a.availabilityScore || a.name.localeCompare(b.name));
    const finalSuggestions: Suggestion[] = candidates.slice(0, targetCount).map(({ availabilityScore, ...rest }) => rest);
    setAllAttemptedNames(localAttemptedNames);

    if (finalSuggestions.length > 0) return { newSuggestions: finalSuggestions };
    const errorMsg = `Couldn't find any available names for that theme. Try being more specific or creative!`;
    return { newSuggestions: [], error: errorMsg };
  };

  const generate = async (themeToUse: string) => {
    if (!themeToUse.trim() || selectedPlatforms.length === 0) return;
    setIsLoading(true);
    setError(null);
    setSuggestions([]);
    setAllAttemptedNames(new Set());

    try {
      const { newSuggestions, error } = await performGeneration(themeToUse, TARGET_SUGGESTION_COUNT);
      if (error && newSuggestions.length === 0) setError(error);
      else setSuggestions(newSuggestions);
    } catch (err) {
      handleApiError(err);
    } finally {
      setIsLoading(false);
    }
  };

  const generateMore = async () => {
    if (!theme.trim() || isLoading || selectedPlatforms.length === 0) return;
    setIsLoading(true);
    setError(null);

    try {
      const { newSuggestions, error } = await performGeneration(theme, TARGET_MORE_SUGGESTIONS);
      if (error && newSuggestions.length === 0) setError(error.replace("Couldn't find any names", "Couldn't find any more unique names"));
      else setSuggestions(prev => [...prev, ...newSuggestions]);
    } catch (err) {
      handleApiError(err, true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApiError = (err: unknown, isGeneratingMore: boolean = false) => {
    console.error(err);
    const action = isGeneratingMore ? "generating more names" : "generating names";
    if (err instanceof Error) {
      if (err.message.startsWith("The AI did not return a valid list")) setError(err.message);
      else if (err.message === "INAPPROPRIATE_CONTENT") setError("This theme is not allowed. Please choose a different topic.");
      else if (err.message.includes('429') || err.message.includes('RESOURCE_EXHAUSTED')) setError('The generator is busy. Please wait a moment and try again.');
      else setError(`An error occurred while ${action}. Please check your connection and try again.`);
    } else {
      setError(`An unexpected error occurred while ${action}. Please try again.`);
    }
  };

  const handleGenerateFromInput = () => {
    scrollOnLoad.current = true;
    generate(theme);
  };

  const handleSelectSuggestedTheme = (selectedTheme: string) => {
    setTheme(selectedTheme);
    scrollOnLoad.current = true;
    generate(selectedTheme);
  };
  
  const handleManualCheck = async () => {
    if (!manualUsername.trim()) {
      setManualCheckError(null);
      setManualCheckResult(null);
      return;
    }
    setIsCheckingManual(true);
    setManualCheckError(null);
    const initialStatuses: Record<string, AvailabilityStatus> = {};
    const platformsToQuery = allPlatforms.filter(platform => {
      const constraints = platformConstraints[platform];
      let isValid = !(manualUsername.length < constraints.min || manualUsername.length > constraints.max || !constraints.regex.test(manualUsername) || (platform === 'Roblox' && (manualUsername.match(/_/g) || []).length > 1) || (platform === 'Xbox' && (manualUsername.startsWith(' ') || manualUsername.endsWith(' '))));
      initialStatuses[platform] = isValid ? 'checking' : 'invalid';
      return isValid;
    });
    setManualCheckResult({ username: manualUsername, statuses: initialStatuses });

    const results = await Promise.all(platformsToQuery.map(async (platform) => {
      try {
        const isAvailable = await checkAvailability(manualUsername, platform);
        return { platform, status: isAvailable ? 'available' : 'taken' as AvailabilityStatus };
      } catch (e) {
        console.error(`Error checking availability for ${platform}:`, e);
        return { platform, status: 'error' as AvailabilityStatus };
      }
    }));

    const finalStatuses = { ...initialStatuses };
    results.forEach(({ platform, status }) => { finalStatuses[platform] = status; });
    setManualCheckResult({ username: manualUsername, statuses: finalStatuses });
    setIsCheckingManual(false);
  };

  const handleSuggestSimilar = () => {
    if (!manualUsername.trim() || isLoading || isCheckingManual) return;
    setTheme(manualUsername); 
    scrollOnLoad.current = true;
    generate(manualUsername);
  };

  const isDictionaryWordDisabled = languages.length > 1;

  useEffect(() => {
    if (isDictionaryWordDisabled && styles.includes('Dictionary-Word')) {
      setStyles(styles => styles.filter(s => s !== 'Dictionary-Word').length > 0 ? styles.filter(s => s !== 'Dictionary-Word') : ['Default']);
    }
  }, [isDictionaryWordDisabled, styles]);

  return (
    <div className="min-h-screen bg-dark-bg text-light-text font-sans p-4 sm:p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center text-center flex-grow">
        <header className="mb-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <SparklesIcon />
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-brand-primary to-brand-secondary text-transparent bg-clip-text py-2">
              AI Username Suggester
            </h1>
          </div>
          <p className="text-lg text-medium-text max-w-2xl">
            Find unique usernames available on your selected platforms, and{' '}
            <a href="#" onClick={(e) => { e.preventDefault(); manualCheckerRef.current?.scrollIntoView({ behavior: 'smooth' }); }} className="underline hover:text-brand-secondary transition-colors duration-200 cursor-pointer">
              check their status on others
            </a>.
          </p>
        </header>

        <main className="w-full flex flex-col items-center gap-6">
          <PlatformSelector selectedPlatforms={selectedPlatforms} onToggle={handlePlatformToggle} isLoading={isLoading} />
          <UsernameInput theme={theme} setTheme={setTheme} onGenerate={handleGenerateFromInput} isLoading={isLoading} />
          <SuggestedThemes onSelect={handleSelectSuggestedTheme} />
          <RangeSlider min={sliderBounds.min} max={sliderBounds.max} value={lengthRange} onChange={setLengthRange} disabled={isLoading} />
          <StyleSelector selectedStyles={styles} onToggle={handleStyleToggle} isLoading={isLoading} isDictionaryWordDisabled={isDictionaryWordDisabled} />
          <GenderSelector selectedGender={gender} onSelect={setGender} isLoading={isLoading} />
          <LanguageSelector selectedLanguages={languages} onToggle={handleLanguageToggle} isLoading={isLoading} />

          {error && (
            <div className="mt-6 bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-center">
              {error}
            </div>
          )}

          {suggestions.length > 0 && (
            <div ref={resultsContainerRef} className="w-full max-w-4xl mt-6">
              <h2 className="text-2xl font-bold mb-4 text-left">Available Usernames:</h2>
              <div className="grid grid-cols-1 gap-4">
                {suggestions.map((suggestion, index) => (
                  <SuggestionCard
                    key={suggestion.id}
                    suggestion={suggestion}
                    index={index}
                    selectedPlatforms={selectedPlatforms}
                  />
                ))}
              </div>
              <div className="mt-8 text-center">
                <button onClick={generateMore} disabled={isLoading} className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-3 bg-brand-secondary text-dark-bg font-bold rounded-full transition-all duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-brand-primary">
                  {isLoading && suggestions.length > 0 ? (
                    <><LoadingSpinner /><span>Generating...</span></>
                  ) : (
                    <><SparklesIcon /><span>See More</span></>
                  )}
                </button>
              </div>
              <p className="mt-6 text-center text-sm text-medium-text italic">
                Disclaimer: Availability checks are a best effort and subject to platform limitations. Always double-check on the official site.
              </p>
            </div>
          )}
          
          <div ref={manualCheckerRef}>
            <ManualChecker username={manualUsername} setUsername={(text) => { setManualUsername(text); setManualCheckError(null); setManualCheckResult(null); }} onCheck={handleManualCheck} onSuggestSimilar={handleSuggestSimilar} isChecking={isCheckingManual} isSuggesting={isLoading} error={manualCheckError} />
            {manualCheckResult && (<ManualCheckResult username={manualCheckResult.username} statuses={manualCheckResult.statuses} platforms={allPlatforms} />)}
          </div>
        </main>
        <footer className="w-full mt-auto pt-8 text-center text-medium-text text-sm">
          <div className="flex justify-center gap-x-6 mb-2">
            <a href="#" className="hover:text-light-text transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-light-text transition-colors duration-200">Terms of Service</a>
          </div>
          <p>&copy; {new Date().getFullYear()} AI Username Suggester. All rights reserved.</p>
          <p className="mt-1">Powered by Google Gemini.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
