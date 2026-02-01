import { useLanguage } from '../LanguageContext';
import { getTranslation } from '../content';
import { GraduationCap, Briefcase, Globe } from 'lucide-react';

export const About = () => {
  const { language } = useLanguage();

  const sections = [
  {
    icon: GraduationCap,
    titleKey: 'aboutEducation',
    contentKey: 'aboutEducationText'
  },
  {
    icon: Briefcase,
    titleKey: 'aboutExperience',
    contentKey: 'aboutExperienceText'
  },
  {
    icon: Globe,
    titleKey: 'aboutInternational',
    contentKey: 'aboutInternationalText'
  }
];


  return (
    <section id="about" className="min-h-screen bg-blue-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-12 text-center">
          {getTranslation('aboutTitle', language)}
        </h1>

        <div className="space-y-8">
          {sections.map(({ icon: Icon, titleKey, contentKey }) => (
            <div
              key={titleKey}
              className="bg-white rounded-lg p-8 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-800">
                  {getTranslation(titleKey, language)}
                </h2>
              </div>
              <p className="text-lg text-slate-700 leading-relaxed ml-16">
                {getTranslation(contentKey, language)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
