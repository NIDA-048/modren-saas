import React from 'react';

interface Article {
  id: number;
  title: string;
  tag: string;
  readTime: string;
  imageUrl: string;
}

const articles: Article[] = [
  {
    id: 1,
    title: 'How to Build a Climate-Ready Data Stack',
    tag: 'Insights',
    readTime: '4 min',
    imageUrl: '/images/article-1.png', // Replace with your actual image paths
  },
  {
    id: 2,
    title: "Sustainability Isn't a Side Project: Making Impact Operational",
    tag: 'Strategy',
    readTime: '7 min',
    imageUrl: '/images/article-2.png',
  },
  {
    id: 3,
    title: 'Inside the Aetherfield Model: How We Turn Data Into Action',
    tag: 'Insights',
    readTime: '5 min',
    imageUrl: '/images/article-3.png',
  },
];

export const JournalSection: React.FC = () => {
  return (
    <>
      {/* Exact Figma Fonts Injection */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Radio+Canada+Big:wght@500&display=swap');
      `}} />

      <section className="relative w-full max-w-[1280px] mx-auto px-5 py-10 md:py-14 xl:py-[40px] flex flex-col items-center gap-10 bg-white overflow-hidden">
        
        {/* Decorative Sticker / Journal Logo (Absolute Positioned) */}
        <div 
          className="hidden md:block absolute opacity-20 pointer-events-none transition-all duration-300
            /* Tablet Placement */
            md:w-[339px] md:h-[130px] md:-left-[182px] md:-top-[142px] md:rotate-[-10deg]
            /* Desktop Placement */
            xl:w-[400px] xl:h-[154px] xl:-left-[298px] xl:-top-[104px]"
        >
          <img 
            src="/images/journal.png" // Using your designated logo image name
            alt="Aetherfield Journal Logo" 
            className="w-full h-full object-contain"
          />
        </div>

        {/* Section Header */}
        <h2 className="w-full max-w-[612px] text-center font-medium text-black"
          style={{ 
            fontFamily: "'Radio Canada Big', sans-serif",
            fontSize: '40px',
            lineHeight: '100%',
            letterSpacing: '-0.03em',
            hangingPunctuation: 'first last'
          }}
        >
          From the journal
        </h2>

        {/* Article Container */}
        <div className="w-full max-w-[620px] flex flex-col items-center gap-6 z-10">
          
          {/* Journal List */}
          <div className="w-full flex flex-col">
            {articles.map((article, index) => (
              <article 
                key={article.id}
                className={`w-full flex flex-col md:flex-row gap-4 md:gap-4 py-6 border-b border-[#DBE0EC]
                  ${index === 0 ? 'border-t' : ''}`}
              >
                {/* Article Image */}
                <div className="w-full md:w-[165px] h-[203px] md:h-[100px] flex-shrink-0 bg-gray-100 rounded-sm overflow-hidden">
                  <img 
                    src={article.imageUrl} 
                    alt={article.title} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Article Meta & Details */}
                <div className="flex flex-col gap-2 flex-grow justify-start">
                  <h3 
                    className="text-black font-medium transition-colors cursor-pointer hover:text-blue-600"
                    style={{ 
                      fontFamily: "'Radio Canada Big', sans-serif",
                      fontSize: '20px',
                      lineHeight: '100%',
                      letterSpacing: '-0.02em',
                      hangingPunctuation: 'first last'
                    }}
                  >
                    {article.title}
                  </h3>
                  
                  {/* Tag & Reading Time */}
                  <div 
                    className="flex items-center gap-2 text-[#6C6C6C] font-normal"
                    style={{ 
                      fontFamily: "'Geist Mono', monospace",
                      fontSize: '14px',
                      lineHeight: '100%',
                      hangingPunctuation: 'first last'
                    }}
                  >
                    <span>{article.tag}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Secondary Call to Action Button */}
          <button 
            className="w-full md:w-auto px-[43px] py-[12px] bg-black text-white hover:bg-neutral-800 transition-colors duration-200"
            style={{ 
              fontFamily: "'Geist Mono', monospace",
              fontSize: '14px',
              fontWeight: 500,
              lineHeight: '100%',
              hangingPunctuation: 'first last'
            }}
          >
            View all articles
          </button>

        </div>
      </section>
    </>
  );
};

export default JournalSection;