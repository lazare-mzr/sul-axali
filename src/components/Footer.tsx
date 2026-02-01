import { useLanguage } from '../LanguageContext';
import { getTranslation } from '../content';

export const Footer = () => {
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm">
            © {currentYear} {getTranslation('name', language)}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
