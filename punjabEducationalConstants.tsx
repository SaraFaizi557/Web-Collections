import React from 'react';
import { WebsiteInfo } from './types';

export const PUNJAB_EDUCATIONAL_WEBSITES_DATA: WebsiteInfo[] = [
    { 
        name: 'School Education Dept.', 
        url: 'https://sed.punjab.gov.pk/', 
        category: 'Government & Commissions', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>School Education Department Punjab</title>
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 8.44L4.53 8.04 12 5.09l7.47 2.95L12 11.44z"/>
            </svg>
        ) 
    },
    { 
        name: 'Higher Education Dept.', 
        url: 'https://hed.punjab.gov.pk/', 
        category: 'Government & Commissions', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>Higher Education Department Punjab</title>
                <path d="M12 2.5l-8 4v8l8 4 8-4v-8l-8-4zm0 2.2l6 3v5.6l-6 3-6-3V7.7l6-3zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"/>
            </svg>
        )
    },
    { 
        name: 'Punjab HEC (PHEC)', 
        url: 'https://phec.edu.pk', 
        category: 'Government & Commissions', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>Punjab Higher Education Commission</title>
                <path d="M12 2L3 7v10l9 5 9-5V7L12 2zm0 2.24L19.5 8 12 11.76 4.5 8 12 4.24zM5 9.32l7 3.89v6.5l-7-3.89V9.32zm14 0v6.5l-7 3.89v-6.5l7-3.89z"/>
            </svg>
        ) 
    },
    { 
        name: 'BISE Lahore', 
        url: 'https://biselahore.com', 
        category: 'Examination Boards', 
        icon: (
             <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>BISE Lahore</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
            </svg>
        ) 
    },
    { 
        name: 'BISE Rawalpindi', 
        url: 'https://biserwp.edu.pk', 
        category: 'Examination Boards', 
        icon: (
             <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>BISE Rawalpindi</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 16.5V17h2v1.5zm1-3c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm-5.41-5.5L4.5 8.91l1.41-1.41 1.09 1.09c.88-.68 1.96-1.09 3.1-1.09s2.22.41 3.1 1.09l1.09-1.09 1.41 1.41-2.09 2.09c.05.32.09.66.09 1s-.04.68-.09 1l2.09 2.09-1.41 1.41-1.09-1.09c-.88.68-1.96 1.09-3.1 1.09s-2.22-.41-3.1-1.09L5.91 18.5 4.5 17.09l2.09-2.09c-.05-.32-.09-.66-.09-1s.04-.68.09-1z"/>
            </svg>
        ) 
    },
    { 
        name: 'BISE Gujranwala', 
        url: 'https://bisegrw.edu.pk', 
        category: 'Examination Boards', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>BISE Gujranwala</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/><path d="M12 9.5c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5 2.5-1.12 2.5-2.5-1.12-2.5-2.5-2.5z"/>
            </svg>
        ) 
    },
    { 
        name: 'BISE Multan', 
        url: 'https://bisemultan.edu.pk', 
        category: 'Examination Boards', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>BISE Multan</title>
                <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2-9h4v2h-4v-2zm0-4h4v2h-4V7z"/>
            </svg>
        ) 
    },
    { 
        name: 'BISE Faisalabad', 
        url: 'https://bisefsd.edu.pk', 
        category: 'Examination Boards', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>BISE Faisalabad</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/><path d="M16.5 12c0-1.93-1.57-3.5-3.5-3.5-1.93 0-3.5 1.57-3.5 3.5s1.57 3.5 3.5 3.5c1.93 0 3.5-1.57 3.5-3.5zm-3.5 1.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
            </svg>
        ) 
    },
    { 
        name: 'BISE Sargodha', 
        url: 'https://bisesargodha.edu.pk', 
        category: 'Examination Boards', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>BISE Sargodha</title>
                <path d="M12,2C6.477,2,2,6.477,2,12s4.477,10,10,10s10-4.477,10-10S17.523,2,12,2z M12,20c-4.411,0-8-3.589-8-8s3.589-8,8-8 s8,3.589,8,8S16.411,20,12,20z"/>
                <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 8c-1.65 0-3-1.35-3-3s1.35-3 3-3 3 1.35 3 3-1.35 3-3 3z"/>
            </svg>
        ) 
    },
    { 
        name: 'BISE Sahiwal', 
        url: 'https://bisesahiwal.edu.pk', 
        category: 'Examination Boards', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>BISE Sahiwal</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4.5c1.38 0 2.5 1.12 2.5 2.5S13.38 11.5 12 11.5 9.5 10.38 9.5 9s1.12-2.5 2.5-2.5zM17 17H7v-1.5c0-1.67 3.33-2.5 5-2.5s5 .83 5 2.5V17z"/>
            </svg>
        ) 
    },
    { 
        name: 'BISE DG Khan', 
        url: 'https://bisedgkhan.edu.pk', 
        category: 'Examination Boards', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>BISE Dera Ghazi Khan</title>
                <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
            </svg>
        ) 
    },
    { 
        name: 'BISE Bahawalpur', 
        url: 'https://bisebahawalpur.edu.pk', 
        category: 'Examination Boards', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>BISE Bahawalpur</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
            </svg>
        ) 
    },
    { 
        name: 'University of the Punjab', 
        url: 'https://pu.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>University of the Punjab</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                <path d="M12 11.55l-5-2.22v3.33l5 2.22 5-2.22v-3.33l-5 2.22zm0-5.11L7 4.22v3.33l5 2.22 5-2.22V4.22L12 6.44z"/>
            </svg>
        ) 
    },
    { 
        name: 'GCU, Lahore', 
        url: 'https://gcu.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>GCU, Lahore</title>
                <path d="M12 2L4 6v1.5l8 4 8-4V6L12 2zm-8 7v6l8 4 8-4v-6l-8 4-8-4z"/>
            </svg>
        ) 
    },
    { 
        name: 'LUMS', 
        url: 'https://lums.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>LUMS</title>
                <path d="M4 4h16v2H4zm0 4h16v2H4zm0 4h10v2H4zm0 4h10v2H4zm12 0h4v2h-4zm0-8h4v2h-4z"/>
            </svg>
        ) 
    },
    { 
        name: 'NUST', 
        url: 'https://nust.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>NUST</title>
                <path d="M12 2L2 7l10 5 10-5L12 2zm0 11.5L4.5 9.25 12 7l7.5 2.25L12 13.5zM2 17l10 5 10-5-10-5-10 5z"/>
            </svg>
        ) 
    },
    { 
        name: 'COMSATS Lahore', 
        url: 'https://lahore.comsats.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>COMSATS Lahore</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
            </svg>
        ) 
    },
    { 
        name: 'UET Lahore', 
        url: 'https://uet.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>UET Lahore</title>
                <path d="M13.28 3.42c-.4-.4-1.04-.4-1.44 0L3.42 11.84c-.4.4-.4 1.04 0 1.44l8.42 8.42c.4.4 1.04.4 1.44 0l8.42-8.42c.4-.4.4-1.04 0-1.44L13.28 3.42zM12 17.5a5.5 5.5 0 110-11 5.5 5.5 0 010 11zm0-9a3.5 3.5 0 100 7 3.5 3.5 0 000-7z"/>
            </svg>
        ) 
    },
    { 
        name: 'BZU Multan', 
        url: 'https://bzu.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>BZU Multan</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-5-9h10v2H7v-2z"/>
            </svg>
        ) 
    },
    { 
        name: 'IUB Bahawalpur', 
        url: 'https://iub.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>IUB Bahawalpur</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
        ) 
    },
    { 
        name: 'University of Sargodha', 
        url: 'https://uos.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>University of Sargodha</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/><path d="M0 0h24v24H0z" fill="none"/><path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
            </svg>
        ) 
    },
    { 
        name: 'GCU Faisalabad', 
        url: 'https://gcuf.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>GCU Faisalabad</title>
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 8.44L4.53 8.04 12 5.09l7.47 2.95L12 11.44z"/>
            </svg>
        ) 
    },
    { 
        name: 'UAF Faisalabad', 
        url: 'https://uaf.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>UAF Faisalabad</title>
                <path d="M22.41 12L12 1.59 1.59 12 12 22.41 22.41 12zM12 19.59L4.41 12 12 4.41 19.59 12 12 19.59z"/><path d="M0 0h24v24H0z" fill="none"/>
            </svg>
        ) 
    },
    { 
        name: 'PUCIT', 
        url: 'https://pucit.edu.pk', 
        category: 'Universities & Colleges', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>PUCIT</title>
                <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z"/>
            </svg>
        ) 
    },
    { 
        name: 'Punjab Skills Dev. Authority', 
        url: 'https://psda.gov.pk', 
        category: 'Skills & Training', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>Punjab Skills Development Authority</title>
                <path d="M12 6l-2 4h4l-2-4zm0 12l-2-4h4l-2 4zm6-6l-4 2v-4l4 2zm-12 0l4 2v-4l-4 2zM3.5 12c0-4.69 3.81-8.5 8.5-8.5s8.5 3.81 8.5 8.5-3.81 8.5-8.5 8.5S3.5 16.69 3.5 12zm2 0c0 3.59 2.91 6.5 6.5 6.5s6.5-2.91 6.5-6.5-2.91-6.5-6.5-6.5-6.5 2.91-6.5 6.5z"/>
            </svg>
        ) 
    },
    { 
        name: 'Punjab Education Foundation', 
        url: 'https://pef.org.pk', 
        category: 'Foundations & Programs', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>Punjab Education Foundation</title>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
            </svg>
        ) 
    },
    { 
        name: 'Punjab Textbook Board (PCTB)', 
        url: 'https://pctb.punjab.gov.pk', 
        category: 'Government & Commissions', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>Punjab Curriculum and Textbook Board</title>
                <path d="M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z"/>
            </svg>
        ) 
    },
    { 
        name: 'Punjab Examination Commission', 
        url: 'https://pec.edu.pk', 
        category: 'Government & Commissions', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>Punjab Examination Commission</title>
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
            </svg>
        ) 
    },
    { 
        name: 'Punjab Educational Endowment Fund', 
        url: 'https://peef.org.pk', 
        category: 'Foundations & Programs', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>Punjab Educational Endowment Fund</title>
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
            </svg>
        ) 
    },
    { 
        name: 'Punjab IT Board (PITB)', 
        url: 'https://pitb.gov.pk', 
        category: 'Skills & Training', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>Punjab Information Technology Board</title>
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM4 18V6h8v12H4zm10 0v-5h6v5h-6zm0-7V6h6v5h-6z"/>
            </svg>
        ) 
    },
    { 
        name: 'School Information System (SIS)', 
        url: 'https://sed.punjab.gov.pk/sis', 
        category: 'Digital Portals & Systems', 
        icon: (
            <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
                <title>School Information System</title>
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
        ) 
    },
];
