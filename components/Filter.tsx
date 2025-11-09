import React from 'react';

type FilterProps = {
  categories: string[];
  activeCategory: string;
  setActiveCategory: (category: string) => void;
};

const Filter: React.FC<FilterProps> = ({ categories, activeCategory, setActiveCategory }) => {
  const allCategories = ['All', ...categories];

  const getButtonClasses = (category: string) => {
    const baseClasses = "px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-bg focus:ring-accent whitespace-nowrap shadow-sm";
    if (activeCategory === category) {
      return `${baseClasses} bg-accent text-white shadow-lg`;
    }
    return `${baseClasses} bg-card-bg text-text-secondary hover:bg-card-border hover:text-text-primary`;
  };

  return (
    <div className="flex justify-center mb-8 md:mb-12">
      <div className="scroll-fade-container w-full">
        <div className="flex w-full space-x-3 overflow-x-auto p-2 -mx-4 sm:-mx-6 lg:-mx-8 hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <div className="flex flex-shrink-0 space-x-3 px-4 sm:px-6 lg:px-8">
              {allCategories.map((category) => (
              <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={getButtonClasses(category)}
                  aria-pressed={activeCategory === category}
              >
                  {category}
              </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filter;