import React from 'react';
import { AvailabilityStatus, Platform } from '../types';
import LoadingSpinner from './LoadingSpinner';
import { 
  CheckIcon, XCircleIcon,
  MinecraftIcon, YouTubeIcon, InstagramIcon, TikTokIcon, XboxIcon, TwitterIcon,
  RedditIcon, SnapchatIcon, TinderIcon, TwitchIcon, RobloxIcon, ChessIcon, PinterestIcon, SpotifyIcon, GitHubIcon
} from './icons';

interface ManualCheckResultProps {
  username: string;
  statuses: Record<string, AvailabilityStatus>;
  platforms: readonly Platform[];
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

const StatusIcon: React.FC<{ status: AvailabilityStatus }> = ({ status }) => {
  switch (status) {
    case 'checking':
      return <LoadingSpinner />;
    case 'available':
      return <CheckIcon className="h-6 w-6 text-brand-primary" />;
    case 'taken':
      return <XCircleIcon className="h-6 w-6 text-red-400" />;
    case 'invalid':
      return <XCircleIcon className="h-6 w-6 text-yellow-400" />;
    case 'error':
      return <XCircleIcon className="h-6 w-6 text-yellow-400" />;
    default:
      return null;
  }
};

const ManualCheckResult: React.FC<ManualCheckResultProps> = ({ username, statuses, platforms }) => {
  return (
    <div className="w-full max-w-4xl mt-4 p-4 bg-dark-card border border-dark-border rounded-lg opacity-0 animate-fade-in-up">
      <h4 className="text-lg font-bold mb-4 text-left">
        Availability for <span className="text-brand-primary font-mono">{username}</span>:
      </h4>
      <ul className="space-y-3">
        {platforms.map(platform => {
          const PlatformIcon = platformIcons[platform];
          const status = statuses[platform];
          let statusText = 'Checking...';
          let statusTextColor = 'text-medium-text';
          if (status === 'available') {
            statusText = 'Available';
            statusTextColor = 'text-brand-primary';
          }
          if (status === 'taken') {
            statusText = 'Taken';
            statusTextColor = 'text-red-400';
          }
           if (status === 'invalid') {
            statusText = 'Invalid Format';
            statusTextColor = 'text-yellow-400';
          }
          if (status === 'error') {
            statusText = 'Error Checking';
            statusTextColor = 'text-yellow-400';
          }

          return (
            <li key={platform} className="flex items-center justify-between p-2 rounded-md bg-gray-900/30">
              <div className="flex items-center gap-3">
                <PlatformIcon className="h-5 w-5 text-light-text" />
                <span className="font-semibold">{platform}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${statusTextColor}`}>{statusText}</span>
                <div className="w-6 h-6 flex items-center justify-center">
                  <StatusIcon status={status} />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ManualCheckResult;