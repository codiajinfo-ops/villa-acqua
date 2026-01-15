import { BUSINESS_CONFIG } from "@/config/business";

export const SEOSection: React.FC = () => {
  const { seo } = BUSINESS_CONFIG;

  return (
    <section className="py-24 bg-bg-light dark:bg-bg-dark border-t border-primary/10">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <h2 className="mb-8 text-primary uppercase">
          {seo.localContent.title}
        </h2>

        <div className="space-y-6 text-lg md:text-xl text-text-primary-light/80 dark:text-gray-300 leading-relaxed font-medium">
          <p>{seo.localContent.text}</p>

          <div className="pt-8 grid grid-cols-2 md:grid-cols-3 gap-6 opacity-60 text-sm font-bold uppercase tracking-widest">
            {seo.keywords.map((keyword, index) => (
              <span
                key={index}
                className="flex items-center justify-center gap-2"
              >
                <span className="w-1 h-1 bg-primary rounded-full"></span>
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
