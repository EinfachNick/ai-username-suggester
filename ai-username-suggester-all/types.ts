
export interface Suggestion {
  id: string;
  name: string;
  // This will hold the availability statuses for the platforms that were
  // selected at the time of generation.
  statuses: Record<string, AvailabilityStatus>;
}

export const platforms = [
  'Chess.com', 
  'GitHub', 
  'Instagram', 
  'Minecraft', 
  'Pinterest', 
  'Reddit', 
  'Roblox', 
  'Snapchat', 
  'Spotify', 
  'TikTok', 
  'Tinder',
  'Twitch', 
  'Twitter', 
  'Xbox', 
  'YouTube'
] as const;

export type Platform = typeof platforms[number];

export type AvailabilityStatus = 'checking' | 'available' | 'taken' | 'error' | 'invalid';

export type Gender = 'Masculine' | 'Feminine' | 'Neutral' | 'Default';

export const languages = [
    'Afrikaans',
    'Arabic (Egyptian)',
    'Chinese (Simplified)',
    'Czech',
    'Danish',
    'Dutch',
    'English',
    'Finnish',
    'French',
    'German',
    'Hindi',
    'Italian',
    'Japanese',
    'Korean',
    'Latin',
    'Lingala',
    'Norwegian',
    'Polish',
    'Portuguese',
    'Romanian',
    'Russian',
    'Spanish',
    'Swedish',
    'Thai',
    'Turkish',
    'Vietnamese'
] as const;

export type Language = typeof languages[number];