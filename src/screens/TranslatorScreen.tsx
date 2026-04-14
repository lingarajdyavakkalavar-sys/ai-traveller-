import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { translateText } from '../services/translator';
import { LANGUAGES, Language } from '../types';

const TranslatorScreen = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [fromLang, setFromLang] = useState<Language>('en');
  const [toLang, setToLang] = useState<Language>('hi');
  const [loading, setLoading] = useState(false);
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setLoading(true);
    try {
      const result = await translateText(inputText, fromLang, toLang);
      setTranslatedText(result);
    } catch (error) {
      console.error('Translation error:', error);
    }
    setLoading(false);
  };

  const swapLanguages = () => {
    const temp = fromLang;
    setFromLang(toLang);
    setToLang(temp);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const getLanguageName = (code: Language) => {
    return LANGUAGES.find(l => l.code === code)?.name || code;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Translator</Text>
        <Text style={styles.subtitle}>Translate to local languages</Text>
      </View>

      <View style={styles.translateContainer}>
        <View style={styles.languageSelectors}>
          <TouchableOpacity
            style={styles.langButton}
            onPress={() => setShowFromPicker(!showFromPicker)}
          >
            <Text style={styles.langButtonText}>{getLanguageName(fromLang)}</Text>
            <Text style={styles.langArrow}>▼</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.swapButton} onPress={swapLanguages}>
            <Text style={styles.swapButtonText}>⇄</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.langButton}
            onPress={() => setShowToPicker(!showToPicker)}
          >
            <Text style={styles.langButtonText}>{getLanguageName(toLang)}</Text>
            <Text style={styles.langArrow}>▼</Text>
          </TouchableOpacity>
        </View>

        {showFromPicker && (
          <View style={styles.picker}>
            <ScrollView style={styles.pickerScroll}>
              {LANGUAGES.map((lang) => (
                <TouchableOpacity
                  key={lang.code}
                  style={[styles.pickerItem, fromLang === lang.code && styles.selectedLang]}
                  onPress={() => {
                    setFromLang(lang.code);
                    setShowFromPicker(false);
                  }}
                >
                  <Text style={[styles.pickerText, fromLang === lang.code && styles.selectedLangText]}>
                    {lang.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {showToPicker && (
          <View style={styles.picker}>
            <ScrollView style={styles.pickerScroll}>
              {LANGUAGES.map((lang) => (
                <TouchableOpacity
                  key={lang.code}
                  style={[styles.pickerItem, toLang === lang.code && styles.selectedLang]}
                  onPress={() => {
                    setToLang(lang.code);
                    setShowToPicker(false);
                  }}
                >
                  <Text style={[styles.pickerText, toLang === lang.code && styles.selectedLangText]}>
                    {lang.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Enter text</Text>
          <TextInput
            style={styles.input}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type or paste text here..."
            placeholderTextColor="#999"
            multiline
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          style={[styles.translateButton, !inputText.trim() && styles.disabledButton]}
          onPress={handleTranslate}
          disabled={!inputText.trim() || loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.translateButtonText}>Translate 🌐</Text>
          )}
        </TouchableOpacity>

        {translatedText && (
          <View style={styles.outputContainer}>
            <Text style={styles.outputLabel}>Translation</Text>
            <View style={styles.output}>
              <Text style={styles.outputText}>{translatedText}</Text>
            </View>
            <TouchableOpacity
              style={styles.copyButton}
              onPress={() => {
                // Note: Clipboard functionality would require expo-clipboard
              }}
            >
              <Text style={styles.copyButtonText}>📋 Copy</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      <View style={styles.quickPhrases}>
        <Text style={styles.sectionTitle}>Quick Phrases</Text>
        {getQuickPhrases(toLang).map((phrase, index) => (
          <TouchableOpacity
            key={index}
            style={styles.phraseCard}
            onPress={() => setInputText(phrase.english)}
          >
            <Text style={styles.phraseEnglish}>{phrase.english}</Text>
            <Text style={styles.phraseTranslated}>{phrase.translated}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const getQuickPhrases = (lang: Language) => {
  const phrases: Record<Language, { english: string; translated: string }[]> = {
    hi: [
      { english: 'Hello', translated: 'नमस्ते' },
      { english: 'Thank you', translated: 'धन्यवाद' },
      { english: 'How much?', translated: 'कितना?' },
      { english: 'Where is...?', translated: '...कहाँ है?' },
      { english: 'Water', translated: 'पानी' },
    ],
    ta: [
      { english: 'Hello', translated: 'வணக்கம்' },
      { english: 'Thank you', translated: 'நன்றி' },
      { english: 'How much?', translated: 'எவ்வளவு?' },
      { english: 'Where is...?', translated: '...எங்கே?' },
      { english: 'Water', translated: 'தண்ணீர்' },
    ],
    te: [
      { english: 'Hello', translated: 'namaste' },
      { english: 'Thank you', translated: 'dhanyavadalu' },
      { english: 'How much?', translated: 'evaru?' },
      { english: 'Where is...?', translated: '...ekkada?' },
      { english: 'Water', translated: 'neelli' },
    ],
    kn: [
      { english: 'Hello', translated: 'ನಮಸ್ಕಾರ' },
      { english: 'Thank you', translated: 'ಧನ್ಯವಾದಗಳು' },
      { english: 'How much?', translated: 'ಎಷ್ಟು?' },
      { english: 'Where is...?', translated: '...ಎಲ್ಲಿ?' },
      { english: 'Water', translated: 'ನೀರು' },
    ],
    ml: [
      { english: 'Hello', translated: 'നമസ്കാരം' },
      { english: 'Thank you', translated: 'നന്ദി' },
      { english: 'How much?', translated: 'എത്ര?' },
      { english: 'Where is...?', translated: '...എവിടെ?' },
      { english: 'Water', translated: 'വെള്ളം' },
    ],
    en: [],
    bn: [], gu: [], mr: [], pa: [], fr: [], es: [], de: [], zh: [], ja: [], ko: [], ru: [],
  };
  return phrases[lang] || phrases.hi;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#4f46e5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginTop: 4,
  },
  translateContainer: {
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
  },
  languageSelectors: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  langButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f7ff',
    borderRadius: 12,
    padding: 12,
  },
  langButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginRight: 8,
  },
  langArrow: {
    fontSize: 12,
    color: '#666',
  },
  swapButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#4f46e5',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  swapButtonText: {
    fontSize: 20,
    color: '#fff',
  },
  picker: {
    backgroundColor: '#f0f7ff',
    borderRadius: 12,
    marginBottom: 16,
    maxHeight: 150,
  },
  pickerScroll: {
    maxHeight: 150,
  },
  pickerItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  selectedLang: {
    backgroundColor: '#4f46e5',
  },
  pickerText: {
    fontSize: 14,
    color: '#333',
  },
  selectedLangText: {
    color: '#fff',
    fontWeight: '600',
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    minHeight: 100,
  },
  translateButton: {
    backgroundColor: '#4f46e5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  translateButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  outputContainer: {
    marginTop: 20,
  },
  outputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  output: {
    backgroundColor: '#f0f7ff',
    borderRadius: 12,
    padding: 16,
    minHeight: 80,
  },
  outputText: {
    fontSize: 18,
    color: '#333',
    lineHeight: 26,
  },
  copyButton: {
    marginTop: 8,
    alignSelf: 'flex-end',
  },
  copyButtonText: {
    fontSize: 14,
    color: '#4f46e5',
    fontWeight: '600',
  },
  quickPhrases: {
    margin: 16,
    marginTop: 0,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  phraseCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  phraseEnglish: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  phraseTranslated: {
    fontSize: 18,
    color: '#4f46e5',
    marginTop: 4,
    fontWeight: '500',
  },
});

export default TranslatorScreen;
