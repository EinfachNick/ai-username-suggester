
import slugify from 'slugify';

/**
 * Transliterates a string containing non-Latin characters (like Cyrillic, Kanji, etc.)
 * into a plain ASCII string. It aims to produce a phonetic or conventional representation.
 * @param text The input string to transliterate.
 * @param options An object with a `lower` property to control casing.
 * @returns A latinized string.
 */
export const transliterate = (text: string, options: { lower?: boolean } = {}): string => {
  if (!text) return '';

  // Default to lowercase unless explicitly told otherwise.
  const lower = options.lower === false ? false : true;

  // Use slugify for robust transliteration.
  // `strict: true`: Removes any characters that cannot be converted to ASCII, ensuring a clean output.
  // `trim: true`: Trims whitespace from start and end.
  return slugify(text, {
    lower: lower,
    strict: true,
    trim: true,
  });
};
