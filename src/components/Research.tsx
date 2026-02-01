import { useLanguage } from '../LanguageContext';
import { getTranslation, publications } from '../content';
import { ExternalLink } from 'lucide-react';

export const Research = () => {
  const { language } = useLanguage();

  const groupedPublications = publications.reduce((acc, pub) => {
    if (!acc[pub.year]) {
      acc[pub.year] = [];
    }
    acc[pub.year].push(pub);
    return acc;
  }, {} as Record<number, typeof publications>);

  const years = Object.keys(groupedPublications)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <section id="research" className="min-h-screen bg-blue-50 py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-6 text-center">
          {getTranslation('researchTitle', language)}
        </h1>

        <p className="text-lg text-slate-700 text-center mb-12 max-w-3xl mx-auto">
          {getTranslation('researchIntro', language)}
        </p>

        <div className="space-y-10">
          {years.map((year) => (
            <div key={year}>
              
              <div className="space-y-4">
                {groupedPublications[year].map((pub, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <h3 className="text-lg font-medium text-slate-800 flex-1">
                        {pub.title}
                      </h3>
                      <a
                        href={pub.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors whitespace-nowrap"
                      >
                        {getTranslation('viewDoi', language)}
                        <ExternalLink className="ml-2 w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
