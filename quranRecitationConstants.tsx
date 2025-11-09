import React from 'react';
import { WebsiteInfo } from './types';

const genericQuranIcon = (
  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-12h2v4h-2v-4zm0 6h2v2h-2v-2z"/>
    <path d="M18 4.22C16.84 3.47 15.47 3 14 3c-2.76 0-5 2.24-5 5v.17c.71-.34 1.48-.54 2.3-.54 1.76 0 3.22.87 4.05 2.18.1.16.19.33.27.51H18V4.22zM8 9.17V9c0-2.76 2.24-5 5-5 .53 0 1.04.08 1.5.22V2.05c-.49-.03-.99-.05-1.5-.05C7.24 2 3 6.24 3 11c0 2.22.89 4.21 2.34 5.66.01-.01 0 0 0 0C6.18 15.82 7 14.52 7 13c0-1.3-.58-2.45-1.46-3.26L8 9.17z"/>
  </svg>
);

export const QURAN_RECITATION_WEBSITES_DATA: WebsiteInfo[] = [
    { name: 'Quran.com', url: 'https://quran.com', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Al-Quran.info', url: 'https://al-quran.info', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Bayyinah TV', url: 'https://www.bayyinah.com/tv', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Quran Central', url: 'https://qurancentral.com', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Islamic TV (Pakistan)', url: 'https://www.islamic.tv', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Makkah TV', url: 'https://www.makkahtv.gov.sa', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Madina TV', url: 'https://www.madinatv.gov.sa', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Quran Radio', url: 'https://www.quranradio.com', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Noor TV (Pakistan)', url: 'https://www.noortv.com.pk', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Hidayat TV (Pakistan)', url: 'https://www.hidayattv.com', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Dawat-e-Islami TV', url: 'https://www.dawateislami.net/tv', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Faizan-e-Madina', url: 'https://faizanemadina.com/live-quran', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Maulana Tariq Jameel', url: 'https://www.tariqjameel.com', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Mufti Menk', url: 'https://www.muftimenk.com', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'IslamQA.info', url: 'https://islamqa.info', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Al-Imam TV', url: 'https://alimam.tv', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Quran Karim - Pakistan', url: 'https://qurankarim.gov.pk', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'IRIB Quran Channel', url: 'https://www.irib.ir/quran', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Al Jazeera Quran', url: 'https://www.aljazeera.net/quran', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Saudia TV - Quran', url: 'https://www.saudiatv.gov.sa', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Egyptian Quran Channel', url: 'https://www.azhar.gov.eg/quran', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Quranic Audio - Al-Sudais', url: 'https://www.quranicaudio.com/reciters/sudais', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Quranic Audio - Al-Muaiqly', url: 'https://www.quranicaudio.com/reciters/mauiqly', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Quranic Audio', url: 'https://www.quranicaudio.com', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Quran.com Audio', url: 'https://quran.com/audio', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Tajweed Quran', url: 'https://tajweedquran.com', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Dr. Abdul Basit Archive', url: 'https://www.abdulbasit.com', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Quran Explorer', url: 'https://quranexplorer.com', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Al-Quran.info - Radio', url: 'https://al-quran.info/radio', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Radio Quran (Bangladesh)', url: 'https://www.radiokuran.com', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Radio Quran (Indonesia)', url: 'https://www.radioquran.id', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Radio Quran (Malaysia)', url: 'https://www.radioquran.my', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Radio Quran (Turkey)', url: 'https://www.kuranradio.com.tr', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Radio Quran (UK)', url: 'https://www.quranradio.co.uk', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Radio Quran (USA)', url: 'https://www.quranradio.org', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'IslamChannel - Quran', url: 'https://www.islamchannel.tv', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Peace TV (Pakistan)', url: 'https://www.peacetv.tv', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Zaitoon TV', url: 'https://www.zaitoontv.com', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Sada-e-Madina', url: 'https://sadaemadina.com/live', category: 'Live TV & Radio', icon: genericQuranIcon },
    { name: 'Darul Uloom Deoband', url: 'https://www.du.ac.in/quran', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Jamia Millia Islamia', url: 'https://www.jmi.ac.in/quran', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Aligarh Muslim University', url: 'https://www.amu.ac.in/quran', category: 'Platforms & Resources', icon: genericQuranIcon },
    { name: 'Quranic Recitation - Al-Hussary', url: 'https://www.quranicaudio.com/reciters/husary', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Quranic Recitation - Al-Jaber', url: 'https://www.quranicaudio.com/reciters/aljaber', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Quranic Recitation - Al-Minshawi', url: 'https://www.quranicaudio.com/reciters/minshawi', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Quranic Recitation - Al-Shuraim', url: 'https://www.quranicaudio.com/reciters/shuraim', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Quranic Recitation - Al-Hudhaify', url: 'https://www.quranicaudio.com/reciters/hudhaify', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Quranic Recitation - Al-Mutairi', url: 'https://www.quranicaudio.com/reciters/mutairi', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Quranic Recitation - Al-Qahtani', url: 'https://www.quranicaudio.com/reciters/qahtani', category: 'Individual Reciters', icon: genericQuranIcon },
    { name: 'Quranic Recitation - Al-Abdul Rahman', url: 'https://www.quranicaudio.com/reciters/abdulrahman', category: 'Individual Reciters', icon: genericQuranIcon },
];