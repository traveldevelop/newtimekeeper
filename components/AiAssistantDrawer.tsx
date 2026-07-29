'use client';

import React, { useState } from 'react';
import { Bot, Send, X, User, RefreshCw, Compass, Globe, Languages, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SAMPLE_BUS_ROUTES } from '@/lib/busData';

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

const POPULAR_LANGUAGES = [
  { id: 'Sinhala', flag: '🇱🇰', name: 'Sinhala (සිංහල)', sub: 'ආයුබෝවන්' },
  { id: 'Tamil', flag: '🇱🇰', name: 'Tamil (தமிழ்)', sub: 'வணக்கம்' },
  { id: 'Singlish', flag: '🇱🇰', name: 'Singlish', sub: 'Sinhala in English script' },
  { id: 'English', flag: '🇬🇧', name: 'English', sub: 'Global standard' },
  { id: 'German', flag: '🇩🇪', name: 'German (Deutsch)', sub: 'Guten Tag' },
  { id: 'French', flag: '🇫🇷', name: 'French (Français)', sub: 'Bonjour' },
  { id: 'Chinese', flag: '🇨🇳', name: 'Chinese (中文)', sub: '你好' },
  { id: 'Japanese', flag: '🇯🇵', name: 'Japanese (日本語)', sub: 'こんにちは' },
  { id: 'Hindi', flag: '🇮🇳', name: 'Hindi (हिन्दी)', sub: 'नमस्ते' },
  { id: 'Spanish', flag: '🇪🇸', name: 'Spanish (Español)', sub: 'Hola' },
];

const LANGUAGE_GREETINGS: Record<string, string> = {
  Sinhala: 'ආයුබෝවන්! 🇱🇰 ලංකා ට්‍රාන්සිට් AI වෙත සාදරයෙන් පිළිගනිමු. මම ඔබගේ බස් මාර්ග සහ කාලසටහන් සහායකයා වෙමි. ඔබට අවශ්‍ය ඕනෑම බස් මාර්ගයක්, කාලසටහනක් හෝ අධිවේගී මාර්ග ගාස්තුවක් ගැන අසන්න!',
  Tamil: 'வணக்கம்! 🇱🇰 லங்கா டிரான்சிட் AI க்கு வரவேற்கிறோம். நான் உங்கள் பேருந்து பாதை மற்றும் நேரலை உதவியாளர். ஏதேனும் பேருந்து பாதை, கட்டணம் அல்லது பயண வழிகாட்டல்கள் பற்றி கேட்கவும்!',
  Singlish: 'Ayubowan! 🇱🇰 Lanka Transit AI ekata sadarayen piliganimur. Bus routes, timetables, and highway fares gana onema deyak ahanna!',
  English: 'Ayubowan! 👋 Welcome to Lanka Transit AI. I am your Sri Lanka bus route & transit assistant. Ask me anything about bus schedules, routes, highway fares, or terminals!',
  German: 'Willkommen! 🇱🇰 Ich bin Lanka Transit AI. Fragen Sie mich nach Buslinien, Fahrplänen und Autobahngebühren in Sri Lanka auf Deutsch!',
  French: 'Bienvenue! 🇱🇰 Je suis Lanka Transit AI. Posez-moi vos questions sur les lignes de bus et les tarifs au Sri Lanka en français !',
  Chinese: '欢迎！🇱🇰 我是 Lanka Transit AI。请用中文随时询问斯里兰卡公交路线、时刻表与高速公路票价！',
  Japanese: 'ようこそ！🇱🇰 Lanka Transit AIへようこそ。スリランカのバス路線、時刻表、高速道路料金について日本語でお気軽にご質問ください！',
  Hindi: 'नमस्ते! 🇱🇰 लंका ट्रांजिट AI में आपका स्वागत है। श्रीलंका बस रूट, समय सारणी और हाईवे किराए के बारे में हिंदी में कुछ भी पूछें!',
  Spanish: '¡Bienvenido! 🇱🇰 Soy Lanka Transit AI. ¡Pregúntame cualquier duda sobre rutas de autobús y tarifas en Sri Lanka en español!',
};

const SUGGESTED_QUERIES: Record<string, string[]> = {
  Sinhala: [
    'කොළඹ සිට නුවරඑළියට යන්න හොඳම බස් එක මොකක්ද?',
    'කොළඹ - ගාල්ල අධිවේගී බස් ගාස්තුව කීයද?',
    'යාපනය රාත්‍රී බස් කාලසටහන කුමක්ද?',
  ],
  Tamil: [
    'கொழும்பில் இருந்து நுவரெலியா செல்ல சிறந்த பேருந்து எது?',
    'தெற்கு அதிவேக நெடுஞ்சாலை பேருந்து கட்டணம் எவ்வளவு?',
    'யாழ்ப்பாணம் இரவுப் பேருந்து நேரங்கள் என்ன?',
  ],
  Singlish: [
    'Colombo idan Kandy yanna bus times mokada?',
    'Southern highway bus fare keeyada?',
    'Jaffna night sleeper bus booking karanne kohomada?',
  ],
  English: [
    'Which bus is best for Colombo to Nuwara Eliya?',
    'How much is Southern Expressway bus fare to Galle?',
    'What is the Jaffna night sleeper bus schedule?',
  ],
};

export default function AiAssistantDrawer({ isOpen, onClose }: AiAssistantDrawerProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);
  const [customLangInput, setCustomLangInput] = useState('');
  const [isChangingLanguage, setIsChangingLanguage] = useState(false);

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const msgCounter = React.useRef(0);

  const getUniqueId = (prefix: string) => {
    msgCounter.current += 1;
    return `${prefix}-${msgCounter.current}`;
  };

  const applyLanguage = (langName: string) => {
    if (!langName.trim()) return;
    const cleanLang = langName.trim();
    setSelectedLanguage(cleanLang);
    setIsChangingLanguage(false);

    const greetingText =
      LANGUAGE_GREETINGS[cleanLang] ||
      `Welcome! 👋 I am Lanka Transit AI. I am set to assist you fluently in ${cleanLang}. Ask me any question about Sri Lankan bus routes, timetables, or expressway fares!`;

    setMessages([
      {
        id: getUniqueId('welcome'),
        sender: 'ai',
        text: greetingText,
      },
    ]);
  };

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: getUniqueId('user'),
      sender: 'user',
      text: textToSend,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          language: selectedLanguage || 'English',
          context: SAMPLE_BUS_ROUTES.map((b) => ({
            routeNumber: b.routeNumber,
            title: b.title,
            from: b.fromCity,
            to: b.toCity,
            priceLKR: b.priceLKR,
            duration: b.duration,
          })),
        }),
      });

      const data = await res.json();
      const aiText = data.text || data.error || 'Sorry, I could not generate a response.';

      setMessages((prev) => [
        ...prev,
        {
          id: getUniqueId('ai'),
          sender: 'ai',
          text: aiText,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: getUniqueId('ai-err'),
          sender: 'ai',
          text: 'Network error communicating with Lanka Transit AI assistant.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  const showLanguageSelector = !selectedLanguage || isChangingLanguage;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-slate-900 border-l border-slate-800 text-white h-full flex flex-col shadow-2xl"
        >
          {/* Header */}
          <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-500 p-0.5 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-sm text-white">Lanka Transit AI</h3>
                  {selectedLanguage && !isChangingLanguage && (
                    <button
                      onClick={() => setIsChangingLanguage(true)}
                      className="text-[10px] font-bold bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/40 px-2 py-0.5 rounded-md flex items-center gap-1 transition-colors"
                      title="Click to switch language"
                    >
                      <Globe className="w-3 h-3 text-sky-400" />
                      {selectedLanguage}
                      <span className="text-[8px] underline text-sky-400 font-normal ml-0.5">Change</span>
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-sky-400 font-medium">Multilingual Bus Route Assistant</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              id="close-ai-drawer-btn"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body content: either Language Selector OR Active Chat */}
          {showLanguageSelector ? (
            <div className="flex-1 p-4 overflow-y-auto space-y-5">
              <div className="ai-language-banner bg-gradient-to-br from-indigo-950/70 to-slate-900 border border-indigo-500/30 rounded-2xl p-4 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/40 flex items-center justify-center mx-auto">
                  <Languages className="w-5 h-5" />
                </div>
                <h4 className="font-black text-base text-white">Choose AI Chat Language</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Select your preferred language or type ANY custom language below. Lanka Transit AI will converse with you fluently in that language!
                </p>
              </div>

              {/* Popular Language Grid */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-sky-400" /> Popular Languages
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {POPULAR_LANGUAGES.map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => applyLanguage(lang.id)}
                      className={`p-3 rounded-xl border text-left transition-all flex items-center justify-between group ${
                        selectedLanguage === lang.id
                          ? 'bg-sky-600 text-white border-sky-400 shadow-md'
                          : 'bg-slate-800/80 hover:bg-slate-800 text-slate-200 border-slate-700/80 hover:border-slate-600'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5 font-bold text-xs">
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                        </div>
                        <p className="text-[10px] text-slate-400 group-hover:text-slate-300">{lang.sub}</p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-transform group-hover:translate-x-0.5" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Language Input */}
              <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                <p className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <span>✍️</span> Or Type Any Language You Want:
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (customLangInput.trim()) applyLanguage(customLangInput.trim());
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="text"
                    placeholder="e.g., German, Russian, Italian, Arabic, Swahili..."
                    value={customLangInput}
                    onChange={(e) => setCustomLangInput(e.target.value)}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    id="custom-lang-input"
                  />
                  <button
                    type="submit"
                    disabled={!customLangInput.trim()}
                    className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-xs font-bold text-white shadow flex items-center gap-1 shrink-0"
                    id="custom-lang-submit-btn"
                  >
                    <span>Start</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>

              {selectedLanguage && (
                <button
                  onClick={() => setIsChangingLanguage(false)}
                  className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
                >
                  Cancel & Keep Current ({selectedLanguage})
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Quick Preset Query Chips based on Language */}
              <div className="p-3 bg-slate-950/80 border-b border-slate-800 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                    <Compass className="w-3 h-3 text-sky-400" /> Suggested Queries ({selectedLanguage}):
                  </p>
                  <button
                    onClick={() => setIsChangingLanguage(true)}
                    className="text-[10px] text-sky-400 hover:underline font-medium"
                  >
                    Change Language
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(SUGGESTED_QUERIES[selectedLanguage || 'English'] || SUGGESTED_QUERIES.English).map(
                    (q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(q)}
                        className="px-2.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium border border-slate-700 text-left"
                      >
                        {q}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Chat Messages Log */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 text-xs ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.sender === 'ai' && (
                      <div className="w-7 h-7 rounded-lg bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div
                      className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-sky-600 text-white rounded-br-none'
                          : 'bg-slate-800/90 text-slate-200 border border-slate-700 rounded-bl-none'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>

                    {msg.sender === 'user' && (
                      <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}

                {isLoading && (
                  <div className="flex items-center gap-2 text-xs text-slate-400 p-2">
                    <RefreshCw className="w-4 h-4 animate-spin text-sky-400" />
                    <span>Consulting Lanka Transit AI database ({selectedLanguage})...</span>
                  </div>
                )}
              </div>

              {/* Input Footer */}
              <div className="p-3 border-t border-slate-800 bg-slate-900">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    placeholder={`Ask in ${selectedLanguage || 'your language'}...`}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-medium"
                    id="ai-chat-input"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="p-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-white shadow"
                    id="ai-chat-send-btn"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

