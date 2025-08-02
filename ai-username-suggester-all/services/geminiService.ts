

import { GoogleGenAI, Type } from "@google/genai";
import { isThemeInappropriate } from './contentFilter';
import { Gender, Language } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const usernameSchema = {
  type: Type.OBJECT,
  properties: {
    usernames: {
      type: Type.ARRAY,
      description: "A list of creative usernames.",
      items: {
        type: Type.STRING,
        description: "A single username."
      }
    }
  },
  required: ['usernames']
};

export const generateUsernames = async (
  theme: string, 
  count: number, 
  styles: string[],
  gender: Gender,
  languages: Language[],
  lengthRange: { min: number, max: number },
  characterConstraints: string,
  requiresLatinization: boolean
): Promise<string[]> => {
  // Pre-emptive check for inappropriate content to avoid API policy violations.
  if (isThemeInappropriate(theme)) {
    console.warn(`Blocked inappropriate theme request: "${theme}"`);
    throw new Error("INAPPROPRIATE_CONTENT");
  }
  
  try {
    const basePrompt = `Generate ${count} exceptionally creative, unique, and memorable usernames inspired by the theme: "${theme}". Aim for names that sound brandable and are not generic. Avoid overly common words associated with the theme.`;
    const constraints = lengthRange.min === lengthRange.max 
      ? `The usernames must be exactly ${lengthRange.min} characters long, and suitable for a wide range of online platforms including social media, gaming, and professional sites. Only include the name itself.`
      : `The usernames must be between ${lengthRange.min} and ${lengthRange.max} characters long, and suitable for a wide range of online platforms including social media, gaming, and professional sites. Only include the name itself.`;
    
    // Descriptions for styles that require specific AI generation behavior.
    const styleDescriptions: { [key: string]: string } = {
        'CamelCase': "in CamelCase format (e.g., 'ExampleName')",
        'Underscored': "using underscores to separate words (e.g., 'example_name')",
        'Alliterative': "alliterative (e.g. 'SlipperySnake')",
        'One-Word': "as a single, powerful-sounding word. This should be a creative fusion of theme-related concepts into one new, pronounceable word (e.g., 'Lethifer' from 'lethal' and 'Lucifer'), or an obscure/archaic word fitting the theme. The fusion should be seamless and clever, NOT just two words combined (e.g., generate 'Vexlore', not 'VexationLore'). The result must be a single, clean word containing only letters, without numbers or special characters.",
        'Dictionary-Word': "as a single, uncommon English word that is verifiably found in a comprehensive dictionary like the Oxford English Dictionary. Prioritize less common, archaic, or esoteric words that fit the theme to ensure uniqueness. The result must be a single, real word containing only letters, without any numbers or special characters.",
    };

    const isCamelCase = styles.includes('CamelCase');
    const usesNonEnglish = languages.length > 0 && languages[0] !== 'English';

    const activeStyleDescriptions = styles
        .filter(s => {
            if (s === 'Default' || !styleDescriptions[s]) return false;
            // Exclude CamelCase from this generic instruction list if we're handling it specially for non-English languages
            if (usesNonEnglish && s === 'CamelCase') return false;
            return true;
        })
        .map(s => styleDescriptions[s]);
    
    let genderInstruction = '';
    if (gender !== 'Default') {
      genderInstruction = `The usernames should have a ${gender.toLowerCase()} connotation.`;
    }

    let languageInstruction = '';
    if (usesNonEnglish) {
        let coreInstruction: string;

        if (languages.length > 1) {
            if (requiresLatinization) {
                 coreInstruction = `Generate usernames by creatively fusing words from the following languages: ${languages.join(' and ')}. The final username must ONLY use English alphabet characters (a-z). First, find theme-related words in each language. Then, transliterate them to the English alphabet (e.g., Pinyin for Chinese, Romaji for Japanese) and combine them into a single, cool-sounding word.`;
            } else {
                coreInstruction = `The usernames must be a creative fusion of the following languages: ${languages.join(' and ')}. First, find authentic words in each language related to the theme. Then, combine them in a clever, seamless way. The final username MUST be in the native scripts of the languages. For example, for Russian/Japanese 'fortress', you could generate 'крепость城'.`;
            }
        } else {
            // Single non-English language
            const language = languages[0];

            if (requiresLatinization) {
                if (isCamelCase) {
                    coreInstruction = `Generate usernames based on the ${language} language, but written as romanized/transliterated words (e.g., Pinyin for Chinese, Romaji for Japanese). CRITICAL: The output MUST be two or more romanized words joined by the '§' marker to indicate CamelCase structure. This is required for post-processing. For example, for a two-word idea, output 'wordOne§wordTwo' as a single string.`;
                    if (language === 'Chinese (Simplified)') {
                        coreInstruction += " For the Chinese words, find unique, poetic, or archaic (古风) words related to the theme, get their Pinyin, and join them with the marker. For example, for 'azure dragon', which is '苍龙' (cāng lóng), the output should be 'cang§long'.";
                    } else if (language === 'Japanese') {
                        coreInstruction += ` For the Japanese words, follow this process: 1. Find authentic Japanese words (nouns, adjectives, concepts) related to the theme. 2. Transliterate these words into Romaji. 3. Join the Romaji words with the '§' marker. The final name must be ONLY authentic Romaji words. For example, for the theme 'shadow warrior', find 'Kage' (影) and 'Senshi' (戦士), and the output must be 'Kage§Senshi'. Do NOT use English words.`;
                    } else if (language === 'Romanian') {
                        coreInstruction += ` For the Romanian words, follow this process: 1. Find authentic Romanian words (nouns, adjectives, concepts) related to the theme. 2. Join the Romanian words with the '§' marker. The final name must be ONLY authentic Romanian words. For example, for the theme 'shadow warrior', find 'Umbră' and 'Războinic', and the output must be 'Umbra§Razboinic'. Do NOT use English words.`;
                    } else if (language === 'Russian') {
                        coreInstruction += ` For the Russian words, follow this process: 1. Find authentic Russian words (nouns, adjectives, concepts) related to the theme. 2. Transliterate these Cyrillic words into the Latin alphabet. 3. Join the transliterated words with the '§' marker. The final name must be ONLY authentic transliterated Russian words. For example, for the theme 'shadow warrior', find 'Тень' (Ten') and 'Воин' (Voin), and the output must be 'Ten§Voin'. Do NOT use English words.`;
                    } else if (language === 'Thai') {
                        coreInstruction += ` For the Thai words, follow this process: 1. Find authentic Thai words related to the theme. 2. Transliterate these words into the Latin alphabet (using RTGS). 3. Join the transliterated words with the '§' marker. The final name must be ONLY authentic transliterated Thai words. For example, for 'blue dragon', find 'มังกร' (Mangkorn) and 'สีฟ้า' (Si Fa), and the output must be 'Mangkorn§SiFa'. Do NOT use English words.`;
                    } else if (language === 'Korean') {
                        coreInstruction += ` For the Korean words, follow this process: 1. Find authentic Korean words (nouns, adjectives, concepts) related to the theme. 2. Transliterate these words into Romaja. 3. Join the Romaja words with the '§' marker. The final name must be ONLY authentic Romaja words. For example, for the theme 'shadow warrior', find 'Geurimja' (그림자) and 'Jeonsa' (전사), and the output must be 'Geurimja§Jeonsa'. Do NOT use English words.`;
                    } else if (language === 'Arabic (Egyptian)') {
                        coreInstruction += ` For the Arabic words, follow this process: 1. Find authentic Arabic words (nouns, adjectives, concepts) related to the theme. 2. Transliterate these words into the Latin alphabet. 3. Join the transliterated words with the '§' marker. The final name must be ONLY authentic transliterated Arabic words. For example, for the theme 'desert king', find 'malik' and 'sahra', and the output must be 'malik§sahra'. Do NOT use English words.`;
                    } else if (language === 'Hindi') {
                        coreInstruction += ` For the Hindi words, follow this process: 1. Find authentic Hindi words (nouns, adjectives, concepts) related to the theme. 2. Transliterate these Devanagari words into the Latin alphabet. 3. Join the transliterated words with the '§' marker. The final name must be ONLY authentic transliterated Hindi words. For example, for 'fire soul', find 'Agni' and 'Atma', and the output must be 'Agni§Atma'. Do NOT use English words.`;
                    } else if (language === 'Vietnamese') {
                        coreInstruction += ` For the Vietnamese words, follow this process: 1. Find authentic Vietnamese words (nouns, adjectives, concepts) related to the theme. 2. Join the Vietnamese words with the '§' marker. The final name must be ONLY authentic Vietnamese words. For example, for the theme 'golden dragon', find 'Rồng' and 'Vàng', and the output must be 'Rong§Vang'. Do NOT use English words.`;
                    }
                } else {
                    let latinizationInstruction = `Generate creative usernames inspired by the ${language} language but written using only English alphabet characters (a-z). The result should be a single word without spaces.`;
                    if (language === 'Chinese (Simplified)') {
                        latinizationInstruction = "Generate creative usernames based on Pinyin (the official romanization system for Standard Chinese). The usernames must be written using only English alphabet characters. Combine Pinyin syllables related to the theme in unique, cool-sounding ways. Avoid simple, common Pinyin words like 'long' or 'feng'. Instead, create more complex or fused names like 'cangqiong', 'feilong', or 'tiexin'.";
                    } else if (language === 'Japanese') {
                        latinizationInstruction = "Generate creative usernames using Romaji (the romanization of Japanese). The process is: 1. Find authentic Japanese words (nouns, adjectives, concepts) related to the theme. 2. Transliterate these words into Romaji. 3. Creatively use or combine these Romaji words. The final name must be a single word composed ONLY of authentic Romaji. Do NOT use any English words. For example, for the theme 'shadow warrior', find words like 'Kage' (影) and 'Senshi' (戦士), and you could generate names like 'Kagesenshi', 'Yamikage', or 'Kagerou' (heat haze, a type of mirage). Prioritize unique, cool-sounding, or poetic words. Do NOT invent English words that sound Japanese.";
                    } else if (language === 'Romanian') {
                        latinizationInstruction = "Generate creative usernames using authentic Romanian words. The process is: 1. Find authentic Romanian words (nouns, adjectives, concepts) related to the theme. 2. Creatively use or combine these words. The final name must be a single word. Diacritics (like ă, â, î, ș, ț) are acceptable as they will be handled later. For example, for the theme 'shadow warrior', find words like 'Umbră' (shadow) and 'Războinic' (warrior), and you could generate names like 'UmbraRazboinic', 'LupNegru' (black wolf), or 'VulturUmbra'. Prioritize unique or poetic words. Do NOT invent English words that sound Romanian.";
                    } else if (language === 'Russian') {
                        latinizationInstruction = "Generate creative usernames using transliterated Russian words. The process is: 1. Find authentic Russian words (nouns, adjectives, concepts) related to the theme. 2. Transliterate these Cyrillic words into the Latin alphabet. 3. Creatively use or combine these transliterated words. The final name must be a single word using only English alphabet characters. For example, for the theme 'shadow warrior', find words like 'Тень' (Ten') and 'Воин' (Voin), and you could generate names like 'TenVoin' or 'TemnyyVoin' (Dark Warrior). Prioritize unique, cool-sounding, or poetic words. Do NOT invent English words that sound Russian.";
                    } else if (language === 'Thai') {
                        latinizationInstruction = "Generate creative usernames using transliterated Thai words. The process is: 1. Find authentic Thai words (nouns, adjectives, concepts) related to the theme. 2. Transliterate these words into the Latin alphabet (using the Royal Thai General System of Transcription). 3. Creatively use or combine these transliterated words. The final name must be a single word using only English alphabet characters. For example, for 'blue dragon', find words like 'มังกร' (Mangkorn) and 'สีฟ้า' (Si Fa), and you could generate names like 'MangkornFa' or 'FaMangkorn'. Prioritize unique, cool-sounding, or poetic words. Do NOT invent English words that sound Thai.";
                    } else if (language === 'Korean') {
                        latinizationInstruction = "Generate creative usernames using Romaja (the romanization of Korean). The process is: 1. Find authentic Korean words (nouns, adjectives, concepts) related to the theme. 2. Transliterate these words into Romaja. 3. Creatively use or combine these Romaja words. The final name must be a single word using only English alphabet characters. For example, for the theme 'shadow warrior', find words like 'Geurimja' (그림자) and 'Jeonsa' (전사), and you could generate names like 'GeurimjaJeonsa' or 'Hukjeonsa' (Black Warrior). Prioritize unique, cool-sounding, or poetic words. Do NOT invent English words that sound Korean.";
                    } else if (language === 'Arabic (Egyptian)') {
                        latinizationInstruction = "Generate creative usernames using transliterated Arabic words. The process is: 1. Find authentic Arabic words (nouns, adjectives, concepts) related to the theme, preferably in the Egyptian dialect. 2. Transliterate these words into the Latin alphabet. 3. Creatively use or combine these transliterated words. The final name must be a single word using only English alphabet characters. For example, for 'desert king', find 'malik' (ملك) and 'sahra' (صحراء), and generate names like 'MalikAlSahra' or 'SahrawiMalik'. Prioritize unique or poetic words. Do NOT invent English words that sound Arabic.";
                    } else if (language === 'Hindi') {
                        latinizationInstruction = "Generate creative usernames using transliterated Hindi words. The process is: 1. Find authentic Hindi words (nouns, adjectives, concepts) related to the theme. 2. Transliterate these Devanagari words into the Latin alphabet. 3. Creatively use or combine these transliterated words. The final name must be a single word using only English alphabet characters. For example, for the theme 'fire soul', find words like 'Agni' (अग्नि) and 'Atma' (आत्मा), and you could generate names like 'AgniAtma' or 'JwalaAtma' (Flame Soul). Prioritize unique, cool-sounding, or poetic words. Do NOT invent English words that sound like Hindi.";
                    } else if (language === 'Vietnamese') {
                        latinizationInstruction = "Generate creative usernames using authentic Vietnamese words. The process is: 1. Find authentic Vietnamese words (nouns, adjectives, concepts) related to the theme. 2. Creatively use or combine these words. The final name must be a single word. Diacritics (like ă, â, ê, ô, ơ, ư, à, á, ạ, ả, ã) are acceptable as they will be handled later. For example, for the theme 'golden dragon', find 'Rồng' (dragon) and 'Vàng' (gold), and you could generate names like 'RongVang' or 'KimLong' (a Sino-Vietnamese term for golden dragon). Prioritize unique or poetic words. Do NOT invent English words that sound Vietnamese.";
                    }
                    coreInstruction = latinizationInstruction;
                }
            } else { // The original logic when latinization is not required
                const isCaseless = ['Chinese (Simplified)', 'Japanese', 'Korean', 'Thai', 'Russian', 'Arabic (Egyptian)', 'Hindi'].includes(language);

                if (isCamelCase && isCaseless) {
                    coreInstruction = `Generate usernames based on authentic, native words from the ${language} language. CRITICAL: The output MUST be two or more words from that language joined by the '§' marker to indicate CamelCase structure. This is required for post-processing. For example, for a two-word idea, output 'wordOne§wordTwo' in the native script. Do NOT provide the transliterated (pinyin, romaji, etc.) version.`;
                    if (language === 'Chinese (Simplified)') {
                         coreInstruction += " For the Chinese words, prioritize characters and words that are more unique, poetic, or archaic (古风). Avoid extremely common, everyday words. For example, for 'dragon', instead of just '龙', consider more descriptive or unique variations like '苍龙' (azure dragon) which would be output as '苍§龙'.";
                    }
                } else {
                    coreInstruction = `The usernames must be based on authentic, native words from the ${language} language. CRITICAL: The final username MUST be written in the language's native script (e.g., for Japanese, use characters like 漢字, ひらがな, etc.). For example, if the theme is 'shadow', a good output would be '影', not 'Kage'.`;
                    if (language === 'Chinese (Simplified)') {
                         coreInstruction += " For Chinese, prioritize characters and words that are more unique, poetic, or archaic (古风). Avoid extremely common, everyday words to increase the chance of the username being available. For example, for 'dragon', instead of just '龙', consider more descriptive or unique variations like '苍龙' (azure dragon) or '虬龙' (horned dragon).";
                    }
                }
            }
        }
        languageInstruction = coreInstruction;
    }

    let styleInstruction;
    if (activeStyleDescriptions.length === 0) {
        styleInstruction = "They should be creative and catchy.";
    } else {
        styleInstruction = `The usernames should be ${activeStyleDescriptions.join(' and ')}.`;
    }

    styleInstruction += ` They must not contain spaces. ${characterConstraints}`;

    const prompt = `${basePrompt} ${languageInstruction} ${genderInstruction} ${styleInstruction} ${constraints}`;
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: usernameSchema,
        temperature: 0.9,
        // Disable thinking for lower latency, as this is for gaming usernames.
        thinkingConfig: { thinkingBudget: 0 },
      }
    });

    let jsonText = response.text;

    if (!jsonText) {
      console.warn("Gemini API returned an empty response text.");
      return [];
    }

    // The model can sometimes return a JSON string wrapped in markdown.
    // Defensively clean the response before parsing.
    if (jsonText.startsWith('```json')) {
      jsonText = jsonText.substring(7, jsonText.length - 3);
    } else if (jsonText.startsWith('```')) {
        jsonText = jsonText.substring(3, jsonText.length - 3);
    }
    jsonText = jsonText.trim();

    try {
      const result = JSON.parse(jsonText);
      
      if (result.usernames && Array.isArray(result.usernames)) {
        // Return raw names. All processing is now done in the App component.
        return result.usernames.filter((name: any) => typeof name === 'string');
      }
      console.warn("Parsed JSON from Gemini, but 'usernames' field was missing or invalid.", result);
      return [];

    } catch (parseError) {
      console.error("Failed to parse JSON from Gemini API. Raw response text was:", jsonText);
      // Throw a more informative error that can be displayed to the user.
      throw new Error("The AI did not return a valid list of names. This can happen with very complex or conflicting style/language combinations. Please try a simpler request.");
    }

  } catch (error) {
    // Preserve our specific, user-friendly error message.
    if (error instanceof Error && error.message.startsWith('The AI did not return')) {
      throw error;
    }
    console.error("Error generating usernames with Gemini:", error);
    if (error instanceof Error && error.message.startsWith("Failed to generate")) {
        throw error;
    }
    // Generic fallback for other issues (e.g. network, API key).
    throw new Error("Failed to generate username suggestions from the AI service.");
  }
};