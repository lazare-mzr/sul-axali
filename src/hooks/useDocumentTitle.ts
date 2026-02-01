import { useEffect } from 'react';
import { useLanguage } from '../LanguageContext';
import { getTranslation } from '../content';

export const useDocumentTitle = () => {
  const { language } = useLanguage();

  useEffect(() => {
    const name = getTranslation('name', language);
    const title = getTranslation('title', language);
    document.title = `${name} - ${title}`;
    document.documentElement.lang = language;
  }, [language]);
};
