'use client';

import { useState } from 'react';
import { useLanguage } from './LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function LanguageModal() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 p-3 rounded-full border border-foreground/10 bg-background/50 backdrop-blur-sm hover:bg-foreground/5 transition-colors z-40"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="text-sm font-bold">{language.toUpperCase()}</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-background border border-foreground/10 rounded-xl p-6 max-w-sm"
            >
              <h3 className="text-lg font-bold mb-4">Select Language</h3>
              <div className="space-y-2">
                {(['en', 'de', 'fr', 'nl', 'it'] as const).map((lang) => {
                  const languageNames = {
                    en: 'English',
                    de: 'Deutsch',
                    fr: 'Français',
                    nl: 'Nederlands',
                    it: 'Italiano'
                  };
                  
                  return (
                    <motion.button
                      key={lang}
                      onClick={() => {
                        setLanguage(lang);
                        setIsOpen(false);
                      }}
                      className={`w-full p-3 rounded-lg transition-colors ${
                        language === lang
                          ? 'bg-accent text-white'
                          : 'bg-foreground/5 hover:bg-foreground/10'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {languageNames[lang]}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
