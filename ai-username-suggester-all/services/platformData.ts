
import { Platform } from '../types';

export interface PlatformConstraint {
  min: number;
  max: number;
  regex: RegExp;
  supportsSpecialChars: boolean;
  allowedSpecials: ('period' | 'underscore' | 'hyphen')[];
  mustStartWithLetter: boolean;
  specialRuleDescription: string | null;
}

export const platformConstraints: Record<Platform, PlatformConstraint> = {
  // Gaming
  'Minecraft': { min: 3, max: 16, regex: /^[a-zA-Z0-9_]+$/, supportsSpecialChars: false, allowedSpecials: ['underscore'], mustStartWithLetter: false, specialRuleDescription: null },
  'Xbox': { min: 1, max: 12, regex: /^[a-zA-Z0-9 ]+$/i, supportsSpecialChars: false, allowedSpecials: [], mustStartWithLetter: false, specialRuleDescription: "Usernames on Xbox can't start or end with a space." },
  'Roblox': { min: 3, max: 20, regex: /^[a-zA-Z0-9_]+$/, supportsSpecialChars: false, allowedSpecials: ['underscore'], mustStartWithLetter: false, specialRuleDescription: "Only one underscore is allowed." },
  'Twitch': { min: 4, max: 25, regex: /^[a-zA-Z0-9_]+$/i, supportsSpecialChars: false, allowedSpecials: ['underscore'], mustStartWithLetter: false, specialRuleDescription: null },
  'Chess.com': { min: 3, max: 25, regex: /^[a-zA-Z0-9_-]+$/i, supportsSpecialChars: false, allowedSpecials: ['underscore', 'hyphen'], mustStartWithLetter: false, specialRuleDescription: null },
  
  // Social Media
  'YouTube': { min: 3, max: 30, regex: /^[\p{L}\p{N}_.-]+$/u, supportsSpecialChars: true, allowedSpecials: ['underscore', 'period', 'hyphen'], mustStartWithLetter: false, specialRuleDescription: null },
  'Twitter': { min: 4, max: 15, regex: /^[\p{L}\p{N}_]+$/u, supportsSpecialChars: true, allowedSpecials: ['underscore'], mustStartWithLetter: false, specialRuleDescription: null },
  'Instagram': { min: 1, max: 30, regex: /^[\p{L}\p{N}_.]+$/u, supportsSpecialChars: true, allowedSpecials: ['underscore', 'period'], mustStartWithLetter: false, specialRuleDescription: null },
  'TikTok': { min: 2, max: 24, regex: /^[\p{L}\p{N}_.]+$/u, supportsSpecialChars: true, allowedSpecials: ['underscore', 'period'], mustStartWithLetter: false, specialRuleDescription: "Usernames can't end with a period." },
  'Reddit': { min: 3, max: 20, regex: /^[a-zA-Z0-9_-]+$/i, supportsSpecialChars: false, allowedSpecials: ['underscore', 'hyphen'], mustStartWithLetter: false, specialRuleDescription: null },
  'Pinterest': { min: 3, max: 30, regex: /^[a-zA-Z0-9_]+$/i, supportsSpecialChars: false, allowedSpecials: ['underscore'], mustStartWithLetter: false, specialRuleDescription: null },
  'Snapchat': { min: 3, max: 15, regex: /^[a-zA-Z][a-zA-Z0-9_.-]*$/, supportsSpecialChars: false, allowedSpecials: ['underscore', 'period', 'hyphen'], mustStartWithLetter: true, specialRuleDescription: null },

  // Professional / Other
  'GitHub': { min: 1, max: 39, regex: /^[a-z\d](?:[a-z\d]|-(?=[a-z\d]))*$/i, supportsSpecialChars: false, allowedSpecials: ['hyphen'], mustStartWithLetter: false, specialRuleDescription: "Hyphens cannot be at the start or end." },
  'Spotify': { min: 1, max: 30, regex: /^[a-zA-Z0-9]+$/i, supportsSpecialChars: false, allowedSpecials: [], mustStartWithLetter: false, specialRuleDescription: null },
  
  // Dating
  'Tinder': { min: 3, max: 20, regex: /^[\p{L}\p{N}_.-]+$/u, supportsSpecialChars: true, allowedSpecials: ['underscore', 'period', 'hyphen'], mustStartWithLetter: false, specialRuleDescription: null },
};
