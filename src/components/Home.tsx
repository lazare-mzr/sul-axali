import { useLanguage } from '../LanguageContext';
import { getTranslation } from '../content';
import { BookOpen, Scale, Users, Building2 } from 'lucide-react';
import profilePhoto from '../../assets/profile.jpg';




export const Home = () => {
  const { language } = useLanguage();

  const expertiseAreas = [
    { icon: Scale, key: 'expertise1' },
    { icon: BookOpen, key: 'expertise2' },
    { icon: Building2, key: 'expertise3' },
    { icon: Users, key: 'expertise4' }
  ];

  return (
    <section id="home" className="min-h-screen bg-blue-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            {getTranslation('name', language)}
          </h1>
          <p className="text-xl sm:text-2xl text-blue-600 font-medium">
            {getTranslation('title', language)}
          </p>
        </div>
        
<img
  src={profilePhoto}
  className="w-40 h-40 rounded-full mx-auto mb-6 object-cover"
/>

        <div className="bg-white rounded-lg shadow-md p-8 sm:p-10 mb-12">
          <h2 className="text-2xl font-semibold text-slate-800 mb-6">
            {getTranslation('homeIntroTitle', language)}
          </h2>
          <ul className="list-disc list-inside space-y-3 text-lg text-slate-700 leading-relaxed">
  {(getTranslation('homeIntro', language) as string[]).map((item) => (
    <li key={item}>{item}</li>
  ))}
</ul>

        </div>

        <div>
          <h2 className="text-2xl font-semibold text-slate-800 mb-8 text-center">
            {getTranslation('homeExpertise', language)}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {expertiseAreas.map(({ icon: Icon, key }) => (
              <div
                key={key}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg text-slate-800 break-words whitespace-normal">
  {(() => {
    const text = getTranslation(key, language);
    const colonIndex = text.indexOf(':');

    if (colonIndex === -1) {
      return <strong>{text}</strong>;
    }

    return (
      <>
        <strong>{text.slice(0, colonIndex)}</strong>
        {text.slice(colonIndex)}
      </>
    );
  })()}
</h3>




                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
