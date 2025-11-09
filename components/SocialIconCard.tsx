import React from 'react';
import { WebsiteInfo } from '../types';

const WebsiteCard: React.FC<WebsiteInfo> = ({ name, icon, url }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${name}'s website`}
      className="group flex flex-col items-center justify-center p-4 sm:p-6 bg-card-bg border border-card-border rounded-lg shadow-lg transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-accent/20 hover:border-accent/50 transform hover:-translate-y-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-bg focus:ring-accent"
    >
      <div className="w-12 h-12 sm:w-16 sm:h-16 text-text-secondary fill-current group-hover:text-accent transition-colors duration-300">
        {icon}
      </div>
      <p className="mt-4 text-sm sm:text-base font-semibold text-center text-text-primary group-hover:text-accent transition-colors duration-300 break-words">
        {name}
      </p>
    </a>
  );
};

export default WebsiteCard;