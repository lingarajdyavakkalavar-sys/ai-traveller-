import axios from 'axios';
import { Language } from '../types';

const TRANSLATE_API = 'https://api.mymemory.translated.net';

export const translateText = async (
  text: string,
  fromLang: Language = 'en',
  toLang: Language
): Promise<string> => {
  try {
    const response = await axios.get(TRANSLATE_API + '/get', {
      params: {
        q: text,
        langpair: `${fromLang}|${toLang}`,
      },
    });
    if (response.data.responseStatus === 200) {
      return response.data.responseData.translatedText;
    }
    return text;
  } catch (error) {
    console.error('Translation error:', error);
    return text;
  }
};

export const detectLanguage = async (text: string): Promise<string> => {
  return 'en';
};

export const getSupportedLanguages = () => {
  return [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'ta', name: 'Tamil' },
    { code: 'te', name: 'Telugu' },
    { code: 'kn', name: 'Kannada' },
    { code: 'ml', name: 'Malayalam' },
    { code: 'mr', name: 'Marathi' },
    { code: 'bn', name: 'Bengali' },
    { code: 'gu', name: 'Gujarati' },
    { code: 'pa', name: 'Punjabi' },
    { code: 'fr', name: 'French' },
    { code: 'es', name: 'Spanish' },
    { code: 'de', name: 'German' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'ru', name: 'Russian' },
  ];
};
