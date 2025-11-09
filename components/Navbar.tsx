import React from 'react';

type View = 'social' | 'freelance' | 'educational' | 'informational' | 'ecommerce' | 'blog' | 'portfolio' | 'pakistanGov' | 'nonprofit' | 'entertainment' | 'quranRecitation' | 'quranTafsir' | 'punjabEdu' | 'university' | 'forum' | 'webApps';

type NavbarProps = {
  activeView: View;
  setActiveView: (view: View) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

const navLinks: { view: View; label: string }[] = [
    { view: 'social', label: 'Social Media' },
    { view: 'freelance', label: 'Freelancing' },
    { view: 'educational', label: 'Educational' },
    { view: 'informational', label: 'Informational' },
    { view: 'ecommerce', label: 'E-commerce' },
    { view: 'blog', label: 'Blogs' },
    { view: 'portfolio', label: 'Portfolio' },
    { view: 'nonprofit', label: 'Nonprofits' },
    { view: 'entertainment', label: 'Entertainment' },
    { view: 'pakistanGov', label: 'Pakistan Gov' },
    { view: 'quranRecitation', label: 'Quran Recitation' },
    { view: 'quranTafsir', label: 'Quran & Tafsir' },
    { view: 'punjabEdu', label: 'Punjab Educational' },
    { view: 'university', label: 'Top Universities' },
    { view: 'forum', label: 'Forums & Communities' },
    { view: 'webApps', label: 'Web Apps' },
  ];

const Navbar: React.FC<NavbarProps> = ({ activeView, setActiveView, isOpen, setIsOpen }) => {
    const getLinkClasses = (view: View) => {
        const baseClasses = 'flex w-full items-center px-4 py-3 text-base font-medium rounded-lg transition-colors duration-200';
        if (activeView === view) {
          return `${baseClasses} bg-accent/10 text-accent`;
        }
        return `${baseClasses} text-text-secondary hover:bg-card-border hover:text-text-primary`;
    };

    return (
        <>
          <div
            className={`fixed inset-0 bg-black/50 z-30 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          ></div>

          <aside
            className={`fixed top-0 left-0 h-full w-64 bg-card-bg border-r border-card-border z-40 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
            role="navigation"
            aria-label="Main navigation"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between p-4 border-b border-card-border h-16">
                <h2 className="text-xl font-bold text-text-primary">Categories</h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="md:hidden p-2 text-text-primary focus:outline-none focus:ring-2 focus:ring-accent rounded-md"
                  aria-label="Close navigation menu"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              
              <nav className="flex-1 overflow-y-auto p-4 hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                <ul className="space-y-1">
                  {navLinks.map(({ view, label }) => (
                    <li key={view}>
                      <button
                        onClick={() => setActiveView(view)}
                        className={getLinkClasses(view)}
                        aria-pressed={activeView === view}
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        </>
      );
};

export default Navbar;