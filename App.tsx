import React, { useState, useEffect } from 'react';
import { SOCIAL_MEDIA_DATA } from './constants';
import { FREELANCE_WEBSITES_DATA } from './freelanceConstants';
import { EDUCATIONAL_WEBSITES_DATA } from './educationalConstants';
import { INFORMATIONAL_WEBSITES_DATA } from './informationalConstants';
import { ECOMMERCE_WEBSITES_DATA } from './ecommerceConstants';
import { BLOG_WEBSITES_DATA } from './blogConstants';
import { PORTFOLIO_WEBSITES_DATA } from './portfolioConstants';
import { PAKISTAN_GOVERNMENT_WEBSITES_DATA } from './pakistanGovernmentConstants';
import { NONPROFIT_WEBSITES_DATA } from './nonprofitConstants';
import { ENTERTAINMENT_WEBSITES_DATA } from './entertainmentConstants';
import { QURAN_RECITATION_WEBSITES_DATA } from './quranRecitationConstants';
import { QURAN_TAFSIR_WEBSITES_DATA } from './quranTafsirConstants';
import { PUNJAB_EDUCATIONAL_WEBSITES_DATA } from './punjabEducationalConstants';
import { UNIVERSITY_WEBSITES_DATA } from './universityConstants';
import { FORUM_WEBSITES_DATA } from './forumConstants';
import { WEB_APPS_DATA } from './webAppsConstants';
import WebsiteCard from './components/SocialIconCard';
import Navbar from './components/Navbar';
import Filter from './components/Filter';

type View = 'social' | 'freelance' | 'educational' | 'informational' | 'ecommerce' | 'blog' | 'portfolio' | 'pakistanGov' | 'nonprofit' | 'entertainment' | 'quranRecitation' | 'quranTafsir' | 'punjabEdu' | 'university' | 'forum' | 'webApps';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('social');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const dataMap = {
    social: { data: SOCIAL_MEDIA_DATA, title: 'Social Media Websites' },
    freelance: { data: FREELANCE_WEBSITES_DATA, title: 'Freelancing Websites' },
    educational: { data: EDUCATIONAL_WEBSITES_DATA, title: 'Educational Websites' },
    informational: { data: INFORMATIONAL_WEBSITES_DATA, title: 'Informational Websites' },
    ecommerce: { data: ECOMMERCE_WEBSITES_DATA, title: 'E-commerce Websites' },
    blog: { data: BLOG_WEBSITES_DATA, title: 'Blog Websites' },
    portfolio: { data: PORTFOLIO_WEBSITES_DATA, title: 'Portfolio Websites' },
    pakistanGov: { data: PAKISTAN_GOVERNMENT_WEBSITES_DATA, title: 'Pakistan Government Websites' },
    nonprofit: { data: NONPROFIT_WEBSITES_DATA, title: 'Nonprofit & Organization Websites' },
    entertainment: { data: ENTERTAINMENT_WEBSITES_DATA, title: 'Entertainment Websites' },
    quranRecitation: { data: QURAN_RECITATION_WEBSITES_DATA, title: 'Quran Recitation Websites' },
    quranTafsir: { data: QURAN_TAFSIR_WEBSITES_DATA, title: 'Quran & Tafsir Websites' },
    punjabEdu: { data: PUNJAB_EDUCATIONAL_WEBSITES_DATA, title: 'Punjab Educational Websites' },
    university: { data: UNIVERSITY_WEBSITES_DATA, title: 'Top Universities of the World' },
    forum: { data: FORUM_WEBSITES_DATA, title: 'Forum & Community Websites' },
    webApps: { data: WEB_APPS_DATA, title: 'Web Applications' },
  };

  const { data: currentData, title } = dataMap[activeView];
  
  useEffect(() => {
    setActiveCategory('All');
  }, [activeView]);

  const categories = [...new Set(currentData.map(item => item.category))].sort();

  const filteredData = activeCategory === 'All'
    ? currentData
    : currentData.filter(item => item.category === activeCategory);
  
  const handleViewChange = (view: View) => {
    setActiveView(view);
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-brand-bg text-text-primary">
      <Navbar
        activeView={activeView}
        setActiveView={handleViewChange}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <div className="md:pl-64">
        <main className="max-w-7xl mx-auto px-4 py-6 sm:p-6 lg:p-8">

          <div className="md:hidden flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold tracking-tight">Web Collections</h1>
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -mr-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent rounded-md"
              aria-label="Open navigation menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
            </button>
          </div>
          
          <header className="hidden md:block text-center mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
              Web Collections
            </h1>
            <p className="mt-4 text-base sm:text-lg text-text-secondary max-w-3xl mx-auto">
              Your quick guide to social, freelance, educational, informational, e-commerce, blogging, portfolio, nonprofit, entertainment, Pakistan government, Quran recitation, Tafsir, Punjab educational, top universities, web applications, and forum/community platforms.
            </p>
          </header>

          <div className="mt-8 md:mt-4">
              <Filter 
                  categories={categories}
                  activeCategory={activeCategory}
                  setActiveCategory={setActiveCategory}
              />

              <section aria-live="polite">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-center mb-10 md:mb-16">{title}</h2>
                  {filteredData.length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
                          {filteredData.map((item) => (
                          <WebsiteCard key={item.name} {...item} />
                          ))}
                      </div>
                  ) : (
                      <div className="text-center text-text-secondary py-16">
                          <p className="text-xl font-semibold">No platforms found</p>
                          <p className="mt-2">There are no items matching the "{activeCategory}" category.</p>
                      </div>
                  )}
              </section>
          </div>

          <footer className="text-center mt-16 text-text-secondary text-sm">
            <p>Built with passion by a Senior Frontend React Engineer.</p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;