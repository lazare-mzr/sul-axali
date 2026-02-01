import { useLanguage } from '../LanguageContext';
import { getTranslation, contactInfo, academicProfileLinks } from '../content';
import { Mail, Facebook, Linkedin, ExternalLink } from 'lucide-react';

export const Contact = () => {
  const { language } = useLanguage();

  return (
    <section id="contact" className="min-h-screen bg-blue-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-6 text-center">
          {getTranslation('contactTitle', language)}
        </h1>

        <p className="text-lg text-slate-600 text-center mb-12 max-w-2xl mx-auto">
          {getTranslation('contactIntro', language)}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-sm p-8 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
              <Mail className="mr-2 w-5 h-5 text-blue-600" />
              {getTranslation('contactEmail', language)}
            </h3>
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-blue-600 hover:text-blue-700 transition-colors break-all"
            >
              {contactInfo.email}
            </a>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              {getTranslation('contactSocial', language)}
            </h3>
            <div className="space-y-3">
              <a
                href={contactInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-slate-600 hover:text-blue-600 transition-colors"
              >
                <Facebook className="mr-3 w-5 h-5" />
                Facebook
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-slate-600 hover:text-blue-600 transition-colors"
              >
                <Linkedin className="mr-3 w-5 h-5" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-8 hover:shadow-md transition-shadow">
            <h3 className="text-xl font-semibold text-slate-900 mb-4">
              {getTranslation('academicProfiles', language)}
            </h3>
            <div className="space-y-3">
              {academicProfileLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-slate-600 hover:text-blue-600 transition-colors group"
                >
                  <span className="flex-1">{link.name}</span>
                  <ExternalLink className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
