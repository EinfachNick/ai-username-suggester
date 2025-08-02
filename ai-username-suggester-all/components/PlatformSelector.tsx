
import React from 'react';
import { Platform, platforms } from '../types';
import { 
  MinecraftIcon, YouTubeIcon, InstagramIcon, TikTokIcon, XboxIcon, TwitterIcon,
  RedditIcon, SnapchatIcon, TinderIcon, TwitchIcon, RobloxIcon, ChessIcon, PinterestIcon, SpotifyIcon, GitHubIcon
} from './icons';

interface PlatformSelectorProps {
  selectedPlatforms: Platform[];
  onToggle: (platform: Platform) => void;
  isLoading: boolean;
}

const platformMeta: Record<Platform, { Icon: React.FC<{ className?: string }> }> = {
  'Chess.com': { Icon: ChessIcon },
  GitHub: { Icon: GitHubIcon },
  Instagram: { Icon: InstagramIcon },
  Minecraft: { Icon: MinecraftIcon },
  Pinterest: { Icon: PinterestIcon },
  Reddit: { Icon: RedditIcon },
  Roblox: { Icon: RobloxIcon },
  Snapchat: { Icon: SnapchatIcon },
  Spotify: { Icon: SpotifyIcon },
  TikTok: { Icon: TikTokIcon },
  Tinder: { Icon: TinderIcon },
  Twitch: { Icon: TwitchIcon },
  Twitter: { Icon: TwitterIcon },
  Xbox: { Icon: XboxIcon },
  YouTube: { Icon: YouTubeIcon },
};

const PlatformSelector: React.FC<PlatformSelectorProps> = ({ selectedPlatforms, onToggle, isLoading }) => {
  return (
    <div className="w-full max-w-4xl text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '50ms' }}>
      <h3 className="text-md text-medium-text mb-3">Check availability on:</h3>
      <div className="flex flex-wrap justify-center gap-3">
        {platforms.map((platform) => {
          const { Icon } = platformMeta[platform];
          const isSelected = selectedPlatforms.includes(platform);
          return (
            <button
              key={platform}
              onClick={() => onToggle(platform)}
              disabled={isLoading}
              className={`px-4 py-2 border rounded-full text-sm transition-all duration-200 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-brand-primary disabled:opacity-50 disabled:cursor-not-allowed
                ${isSelected
                  ? 'bg-brand-primary text-dark-bg border-brand-primary font-bold'
                  : 'bg-dark-card border-dark-border text-light-text hover:bg-brand-primary/20 hover:border-brand-primary'
                }`}
            >
              <Icon className="h-4 w-4" />
              <span>{platform}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default PlatformSelector;