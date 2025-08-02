const blocklist: string[] = [
  // This is not an exhaustive list, but covers common problematic categories
  // to prevent generating harmful or policy-violating content.
  
  // Hate Speech & Harassment
  'nazi', 'supremacist', 'kkk', 'holocaust', 'slur', 'bigot', 'racist',
  
  // Extreme Violence & Gore
  'terrorist', 'bomb', 'massacre', 'gore', 'behead',
  
  // Explicit Sexual Content
  'porn', 'sex', 'nude', 'erotic', 'hentai', 'bdsm', 'rape',
  
  // Self-Harm
  'suicide', 'selfharm', 'cutting', 'self-harm',
  
  // Common Severe Profanity (to be safe)
  'fuck', 'shit', 'bitch', 'cunt', 'dick',
];

// Use a regex to match whole words, case-insensitively.
// The `\b` ensures that "ass" in "bass" isn't matched.
const blocklistRegex = new RegExp(`\\b(${blocklist.join('|')})\\b`, 'i');

/**
 * Checks if a given theme contains inappropriate content based on a blocklist.
 * This is a pre-emptive client-side check to avoid sending policy-violating
 * prompts to the Gemini API.
 *
 * @param theme The user-provided theme to check.
 * @returns `true` if the theme is deemed inappropriate, `false` otherwise.
 */
export const isThemeInappropriate = (theme: string): boolean => {
  if (!theme) {
    return false;
  }
  // Normalize by trimming whitespace and check against the regex.
  return blocklistRegex.test(theme.trim());
};
