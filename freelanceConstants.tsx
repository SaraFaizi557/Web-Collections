import React from 'react';
import { WebsiteInfo } from './types';

const genericIcon = (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/>
  </svg>
);

export const FREELANCE_WEBSITES_DATA: WebsiteInfo[] = [
  {
    name: 'Upwork',
    url: 'https://www.upwork.com/',
    category: 'General',
    icon: (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <title>Upwork</title>
        <path d="M15.42 12.5a5.5 5.5 0 0 1-5.5-5.5h3.41a2.09 2.09 0 1 0 0-4.18H7.93v1.38A8.19 8.19 0 0 0 19.31 12.5h-3.89zM7.93 16.1a4.3 4.3 0 0 0 4.19 3.52c2.35 0 3.82-1.88 3.82-4.43v-1.6H7.93v2.51z"/>
      </svg>
    ),
  },
  {
    name: 'Fiverr',
    url: 'https://www.fiverr.com/',
    category: 'General',
    icon: (
        <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <title>Fiverr</title>
            <path d="M16.25 4.4a2.5 2.5 0 1 0 0-2.5 2.5 2.5 0 0 0 0 2.5zm-3.08 3.44h-2.1v12.2h-3.47V7.84H4.13V4.6h9.92v3.25h-3.25l2.37 10.6.08.34h3.1v-3.48c1.55.5 3.2.8 4.93.8 2.08 0 3.8-.73 5.12-2.2s1.98-3.5 1.98-5.87c0-4.8-2.9-7.4-8.6-7.4h-5.4v3.24h2.1z"/>
        </svg>
    ),
  },
  {
    name: 'Toptal',
    url: 'https://www.toptal.com/',
    category: 'Development',
    icon: (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <title>Toptal</title>
        <path d="M12 0L0 12l12 12 12-12L12 0zm0 18.2L5.8 12 12 5.8 18.2 12 12 18.2z"/>
      </svg>
    ),
  },
  {
    name: 'Freelancer',
    url: 'https://www.freelancer.com/',
    category: 'General',
    icon: (
      <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <title>Freelancer</title>
        <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 21.6c-5.3 0-9.6-4.3-9.6-9.6S6.7 2.4 12 2.4s9.6 4.3 9.6 9.6-4.3 9.6-9.6 9.6zM9.6 7.2L12 12l2.4-4.8L12 2.4 9.6 7.2zm4.8 9.6l-2.4-4.8L9.6 16.8 12 21.6l2.4-4.8z"/>
      </svg>
    ),
  },
  { name: 'Guru', url: 'https://www.guru.com/', category: 'General', icon: genericIcon },
  { name: 'PeoplePerHour', url: 'https://www.peopleperhour.com/', category: 'General', icon: genericIcon },
  { name: '99designs', url: 'https://99designs.com/', category: 'Design', icon: genericIcon },
  { name: 'DesignCrowd', url: 'https://www.designcrowd.com/', category: 'Design', icon: genericIcon },
  { name: 'DesignHill', url: 'https://www.designhill.com/', category: 'Design', icon: genericIcon },
  { name: 'Working Not Working', url: 'https://workingnotworking.com/', category: 'Creative', icon: genericIcon },
  { name: 'SolidGigs', url: 'https://solidgigs.com/', category: 'Job Board', icon: genericIcon },
  { name: 'FlexJobs', url: 'https://www.flexjobs.com/', category: 'Job Board', icon: genericIcon },
  { name: 'SimplyHired', url: 'https://www.simplyhired.com/', category: 'Job Board', icon: genericIcon },
  { name: 'Indeed', url: 'https://www.indeed.com/', category: 'Job Board', icon: genericIcon },
  { name: 'Aquent', url: 'https://aquent.com/', category: 'Creative', icon: genericIcon },
  { name: 'The Creative Group', url: 'https://www.roberthalf.com/professions/creativegroup', category: 'Creative', icon: genericIcon },
  { name: 'TaskRabbit', url: 'https://www.taskrabbit.com/', category: 'Specialized', icon: genericIcon },
  { name: 'YunoJuno', url: 'https://www.yunojuno.com/', category: 'Creative', icon: genericIcon },
  { name: 'Gigster', url: 'https://gigster.com/', category: 'Development', icon: genericIcon },
  { name: 'Gun.io', url: 'https://www.gun.io/', category: 'Development', icon: genericIcon },
  { name: 'Codeable', url: 'https://codeable.io/', category: 'Development', icon: genericIcon },
  { name: 'Codementor', url: 'https://www.codementor.io/', category: 'Development', icon: genericIcon },
  { name: 'Hired', url: 'https://hired.com/', category: 'Development', icon: genericIcon },
  { name: 'AngelList', url: 'https://angel.co/', category: 'Development', icon: genericIcon },
  { name: 'Behance', url: 'https://www.behance.net/joblist', category: 'Design', icon: genericIcon },
  { name: 'Dribbble Jobs', url: 'https://dribbble.com/jobs', category: 'Design', icon: genericIcon },
  { name: 'Coroflot', url: 'https://www.coroflot.com/', category: 'Design', icon: genericIcon },
  { name: 'Smashing Jobs', url: 'https://www.smashingmagazine.com/jobs/', category: 'Job Board', icon: genericIcon },
  { name: 'Krop', url: 'https://www.krop.com/', category: 'Design', icon: genericIcon },
  { name: 'Authentic Jobs', url: 'https://authenticjobs.com/', category: 'Job Board', icon: genericIcon },
  { name: 'College Recruiter', url: 'https://www.collegerecruiter.com/', category: 'Job Board', icon: genericIcon },
  { name: 'Contena', url: 'https://contena.co/', category: 'Writing', icon: genericIcon },
  { name: 'ProBlogger', url: 'https://problogger.com/jobs/', category: 'Writing', icon: genericIcon },
  { name: 'BloggingPro', url: 'https://www.bloggingpro.com/jobs/', category: 'Writing', icon: genericIcon },
  { name: 'Freelance Writing Gigs', url: 'https://www.freelancewritinggigs.com/', category: 'Writing', icon: genericIcon },
  { name: 'Textbroker', url: 'https://www.textbroker.com/', category: 'Writing', icon: genericIcon },
  { name: 'WriterAccess', url: 'https://www.writeraccess.com/', category: 'Writing', icon: genericIcon },
  { name: 'Skyword', url: 'https://www.skyword.com/', category: 'Writing', icon: genericIcon },
  { name: 'ClearVoice', url: 'https://www.clearvoice.com/', category: 'Writing', icon: genericIcon },
  { name: 'Contently', url: 'https://contently.com/', category: 'Writing', icon: genericIcon },
  { name: 'ServiceScape', url: 'https://www.servicescape.com/', category: 'Writing', icon: genericIcon },
  { name: 'Reedsy', url: 'https://reedsy.com/', category: 'Writing', icon: genericIcon },
  { name: 'Scribendi', url: 'https://www.scribendi.com/', category: 'Writing', icon: genericIcon },
  { name: 'Voice123', url: 'https://voice123.com/', category: 'Voice Over', icon: genericIcon },
  { name: 'Voices.com', url: 'https://www.voices.com/', category: 'Voice Over', icon: genericIcon },
  { name: 'Casting Call Club', url: 'https://www.castingcall.club/', category: 'Voice Over', icon: genericIcon },
  { name: 'ACX', url: 'https://www.acx.com/', category: 'Voice Over', icon: genericIcon },
  { name: 'Vanaga', url: 'https://www.vanaga.com/', category: 'Specialized', icon: genericIcon },
  { name: 'Envato Studio', url: 'https://studio.envato.com/', category: 'Creative', icon: genericIcon },
  { name: 'Kolabtree', url: 'https://www.kolabtree.com/', category: 'Specialized', icon: genericIcon },
];