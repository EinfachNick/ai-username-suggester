
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Suggestion, AvailabilityStatus, platforms as allPlatforms, Platform } from '../types';
import { 
  ClipboardIcon, CheckIcon, XCircleIcon, MinecraftIcon, YouTubeIcon, InstagramIcon, TikTokIcon,
  XboxIcon, TwitterIcon, RedditIcon, SnapchatIcon, TinderIcon, TwitchIcon, RobloxIcon,
  ChessIcon, PinterestIcon, SpotifyIcon, GitHubIcon, LightbulbIcon
} from './icons';
import { checkAvailability } from '../services/availabilityService';
import LoadingSpinner from './LoadingSpinner';
import { usernameSuffixes, usernamePrefixes } from '../services/usernameModifiers';
import { platformConstraints } from '../services/platformData';

interface SuggestionCardProps {
  suggestion: Suggestion;
  selectedPlatforms: Platform[];
  index: number;
}

const platformIcons: Record<Platform, React.FC<{ className?: string }>> = {
  'Chess.com': ChessIcon,
  GitHub: GitHubIcon,
  Instagram: InstagramIcon,
  Minecraft: MinecraftIcon,
  Pinterest: PinterestIcon,
  Reddit: RedditIcon,
  Roblox: RobloxIcon,
  Snapchat: SnapchatIcon,
  Spotify: SpotifyIcon,
  TikTok: TikTokIcon,
  Tinder: TinderIcon,
  Twitch: TwitchIcon,
  Twitter: TwitterIcon,
  Xbox: XboxIcon,
  YouTube: YouTubeIcon,
};

interface PlatformStatusProps {
  platform: Platform;
  status: AvailabilityStatus;
  isSelected: boolean;
  username: string;
}

const PlatformStatus: React.FC<PlatformStatusProps> = ({ platform, status, isSelected, username }) => {
  const Icon = platformIcons[platform];
  const [showSuggestions, setShowSuggestions] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showSuggestions) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showSuggestions]);

  if (status === 'checking') {
    return (
      <div className="relative w-6 h-6 flex items-center justify-center" title={`${platform}: Checking...`}>
        <Icon className="h-5 w-5 text-gray-500" />
        <div className="absolute inset-0 flex items-center justify-center bg-dark-card/60 rounded-full">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (status === 'taken' && isSelected) {
    const constraints = platformConstraints[platform];
    const validSuffixes = usernameSuffixes.filter(suffix => {
      const newName = username + suffix;
      return newName.length <= constraints.max && constraints.regex.test(newName);
    });
    const validPrefixes = usernamePrefixes.filter(prefix => {
      const newName = prefix + username;
      return newName.length <= constraints.max && constraints.regex.test(newName);
    });
    const hasSuggestions = validSuffixes.length > 0 || validPrefixes.length > 0;

    return (
      <div className="relative" ref={popoverRef}>
        <div 
          className="flex items-center gap-0.5 cursor-pointer"
          title={hasSuggestions ? `${platform}: Taken. Click for ideas.` : `${platform}: Taken`}
          onClick={() => hasSuggestions && setShowSuggestions(prev => !prev)}
        >
          <Icon className="h-6 w-6 text-red-700" />
          {hasSuggestions && <LightbulbIcon className="h-4 w-4 text-yellow-400" />}
        </div>
        
        {showSuggestions && (
          <div className="absolute z-20 top-full right-0 mt-2 w-max max-w-xs p-3 bg-gray-900 border border-dark-border rounded-lg shadow-2xl">
              <h4 className="font-bold text-sm text-light-text mb-2">Try these variations:</h4>
              <div className="flex flex-col gap-3 max-h-48 overflow-y-auto pr-2">
                {validPrefixes.length > 0 && (
                  <div>
                    <p className="text-xs text-medium-text font-semibold mb-1.5">Prefixes</p>
                    <div className="flex flex-wrap gap-1.5">
                      {validPrefixes.map(prefix => (
                        <p key={prefix} className="text-sm font-mono bg-dark-card py-0.5 px-1.5 rounded" title="A suggested variation"><span className="text-brand-primary">{prefix}</span>{username}</p>
                      ))}
                    </div>
                  </div>
                )}
                {validSuffixes.length > 0 && (
                   <div>
                      <p className="text-xs text-medium-text font-semibold mb-1.5">Suffixes</p>
                      <div className="flex flex-wrap gap-1.5">
                        {validSuffixes.map(suffix => (
                          <p key={suffix} className="text-sm font-mono bg-dark-card py-0.5 px-1.5 rounded" title="A suggested variation">{username}<span className="text-brand-primary">{suffix}</span></p>
                        ))}
                      </div>
                  </div>
                )}
              </div>
          </div>
        )}
      </div>
    );
  }

  let iconColor = 'text-yellow-400';
  let title = `${platform}: Error checking availability`;

  if (status === 'available') {
    iconColor = 'text-green-400';
    title = `${platform}: Available`;
  }
  if (status === 'taken') {
    iconColor = 'text-red-400';
    title = `${platform}: Taken`;
  }
  if (status === 'invalid') {
    iconColor = 'text-yellow-400';
    title = `${platform}: Invalid Format`;
  }

  return (
    <div title={title}>
      <Icon className={`h-6 w-6 ${iconColor}`} />
    </div>
  );
};

const SuggestionCard: React.FC<SuggestionCardProps> = ({ suggestion, selectedPlatforms, index }) => {
  const [statuses, setStatuses] = useState<Record<string, AvailabilityStatus>>(suggestion.statuses);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const checkRemainingPlatforms = async () => {
      const platformsToCheck = allPlatforms.filter(p => !(p in suggestion.statuses));
      
      if (platformsToCheck.length > 0) {
        const checkingStatuses = platformsToCheck.reduce((acc, p) => ({ ...acc, [p]: 'checking' }), {});
        setStatuses(prev => ({ ...prev, ...checkingStatuses }));

        for (const platform of platformsToCheck) {
          try {
            const isAvailable = await checkAvailability(suggestion.name, platform);
            setStatuses(prev => ({ ...prev, [platform]: isAvailable ? 'available' : 'taken' }));
          } catch (e) {
            if (e instanceof Error && e.message.startsWith('Invalid format')) {
              setStatuses(prev => ({ ...prev, [platform]: 'invalid' }));
            } else {
              setStatuses(prev => ({ ...prev, [platform]: 'error' }));
            }
          }
        }
      }
    };
    
    checkRemainingPlatforms();
  }, [suggestion.name, suggestion.statuses]);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(suggestion.name);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [suggestion.name]);

  const animationDelay = `${index * 100}ms`;

  return (
    <div 
      className="bg-dark-card border border-dark-border rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg opacity-0 animate-fade-in-up"
      style={{ animationDelay }}
    >
      <span className="text-lg font-mono text-light-text tracking-wider mr-4 whitespace-nowrap">{suggestion.name}</span>
      <div className="flex w-full sm:w-auto items-center justify-end gap-4">
        <div className="grid grid-cols-8 gap-x-2.5 gap-y-3">
          {allPlatforms.map(p => (
            <PlatformStatus 
              key={p} 
              platform={p} 
              status={statuses[p] ?? 'checking'} 
              isSelected={selectedPlatforms.includes(p)}
              username={suggestion.name}
            />
          ))}
        </div>
        <div className="border-l border-dark-border h-12 self-center" />
        <button
          onClick={handleCopy}
          className="p-2 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-card focus:ring-brand-primary transition-colors duration-200"
          aria-label={`Copy username ${suggestion.name}`}
          disabled={copied}
        >
          {copied ? <CheckIcon /> : <ClipboardIcon />}
        </button>
      </div>
    </div>
  );
};

export default SuggestionCard;
