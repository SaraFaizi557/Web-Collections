import React from 'react';
import { WebsiteInfo } from './types';

const genericWebAppIcon = (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM4 6h16v2H4V6zm0 12v-8h16v8H4z"/>
    <path d="M6 12h2v2H6zM10 12h2v2h-2zM14 12h2v2h-2z"/>
  </svg>
);

export const WEB_APPS_DATA: WebsiteInfo[] = [
    { name: 'Replit', url: 'https://replit.com', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'CodePen', url: 'https://codepen.io', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'JSFiddle', url: 'https://jsfiddle.net', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'JS Bin', url: 'https://jsbin.com', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'Glitch', url: 'https://glitch.com', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'StackBlitz', url: 'https://stackblitz.com', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'GitHub Codespaces', url: 'https://github.com/codespaces', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'Gitpod', url: 'https://gitpod.io', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'CoderPad', url: 'https://coderpad.io', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'HackerRank', url: 'https://www.hackerrank.com/test', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'LeetCode', url: 'https://leetcode.com/contest', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'CodeChef', url: 'https://www.codechef.com/ide', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'Ideone', url: 'https://ideone.com', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'OneCompiler', url: 'https://onecompiler.com', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'Paiza.IO', url: 'https://paiza.io', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'JDoodle', url: 'https://www.jdoodle.com', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'Programiz Compiler', url: 'https://www.programiz.com/python-programming/online-compiler', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'TutorialsPoint Compiler', url: 'https://www.tutorialspoint.com/online_compilers.htm', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'OnlineGDB', url: 'https://www.onlinegdb.com', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'CompileJava.net', url: 'https://www.compilejava.net', category: 'Programming & IDEs', icon: genericWebAppIcon },
    { name: 'Google Docs', url: 'https://docs.google.com', category: 'Productivity & Office', icon: genericWebAppIcon },
    { name: 'Google Sheets', url: 'https://sheets.google.com', category: 'Productivity & Office', icon: genericWebAppIcon },
    { name: 'Google Slides', url: 'https://slides.google.com', category: 'Productivity & Office', icon: genericWebAppIcon },
    { name: 'Microsoft 365 Online', url: 'https://www.office.com', category: 'Productivity & Office', icon: genericWebAppIcon },
    { name: 'Zoho Writer', url: 'https://writer.zoho.com', category: 'Productivity & Office', icon: genericWebAppIcon },
    { name: 'Zoho Sheet', url: 'https://sheet.zoho.com', category: 'Productivity & Office', icon: genericWebAppIcon },
    { name: 'Zoho Show', url: 'https://show.zoho.com', category: 'Productivity & Office', icon: genericWebAppIcon },
    { name: 'OnlyOffice', url: 'https://www.onlyoffice.com', category: 'Productivity & Office', icon: genericWebAppIcon },
    { name: 'CryptPad', url: 'https://cryptpad.fr', category: 'Productivity & Office', icon: genericWebAppIcon },
    { name: 'Etherpad', url: 'https://etherpad.org', category: 'Productivity & Office', icon: genericWebAppIcon },
    { name: 'Figma', url: 'https://figma.com', category: 'Design & Creative', icon: genericWebAppIcon },
    { name: 'Canva', url: 'https://www.canva.com', category: 'Design & Creative', icon: genericWebAppIcon },
    { name: 'Pixlr', url: 'https://pixlr.com', category: 'Design & Creative', icon: genericWebAppIcon },
    { name: 'Photopea', url: 'https://www.photopea.com', category: 'Design & Creative', icon: genericWebAppIcon },
    { name: 'Vectr', url: 'https://vectr.com', category: 'Design & Creative', icon: genericWebAppIcon },
    { name: 'Gravit Designer', url: 'https://www.designer.io', category: 'Design & Creative', icon: genericWebAppIcon },
    { name: 'Lunacy', url: 'https://icons8.com/lunacy', category: 'Design & Creative', icon: genericWebAppIcon },
    { name: 'Inkscape Web (Beta)', url: 'https://svg-edit.github.io/svgedit/releases/latest/editor/svg-editor.html', category: 'Design & Creative', icon: genericWebAppIcon },
    { name: 'Krita Online', url: 'https://krita.org/en/download/krita-web/', category: 'Design & Creative', icon: genericWebAppIcon },
    { name: 'Miro', url: 'https://miro.com', category: 'Design & Creative', icon: genericWebAppIcon },
    { name: 'Trello', url: 'https://trello.com', category: 'Project Management', icon: genericWebAppIcon },
    { name: 'Asana', url: 'https://asana.com', category: 'Project Management', icon: genericWebAppIcon },
    { name: 'ClickUp', url: 'https://clickup.com', category: 'Project Management', icon: genericWebAppIcon },
    { name: 'Notion', url: 'https://notion.so', category: 'Project Management', icon: genericWebAppIcon },
    { name: 'Slack', url: 'https://slack.com', category: 'Project Management', icon: genericWebAppIcon },
    { name: 'Basecamp', url: 'https://basecamp.com', category: 'Project Management', icon: genericWebAppIcon },
    { name: 'Airtable', url: 'https://airtable.com', category: 'Project Management', icon: genericWebAppIcon },
    { name: 'Monday.com', url: 'https://monday.com', category: 'Project Management', icon: genericWebAppIcon },
    { name: 'Coda', url: 'https://coda.io', category: 'Project Management', icon: genericWebAppIcon },
    { name: 'draw.io (Diagrams.net)', url: 'https://app.diagrams.net', category: 'Design & Creative', icon: genericWebAppIcon },
];
