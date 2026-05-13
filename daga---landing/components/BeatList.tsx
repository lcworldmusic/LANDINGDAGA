import React from 'react';
import { Instagram, Youtube } from './Icons';
import { ASSETS } from '../constants';

const SOCIAL_LINKS = [
  {
    name: 'INSTAGRAM',
    label: 'FOLLOW THE WAVE',
    link: 'https://www.instagram.com/estoesdaga?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
    icon: <Instagram className="w-6 h-6" />
  },
  {
    name: 'YOUTUBE - COMPOSITOR',
    label: 'OFFICIAL CHANNEL',
    link: 'https://youtube.com/@el.est.da.g.a?si=9kCq5mbUz5x5h8Ef',
    icon: <Youtube className="w-6 h-6" />
  },
  {
    name: 'YOUTUBE - ARTISTA',
    label: 'OFFICIAL CHANNEL',
    link: 'https://youtube.com/@estoesd.a.g.a?si=rWBgASzp3MEUBS-F',
    icon: <Youtube className="w-6 h-6" />
  }
];

const HIGHLIGHTED_SONGS = [
  {
    title: 'VIDA',
    link: 'https://youtu.be/XIjdlwe-GD0?si=8g7tQY0URYmI2ym3',
    image: 'https://i.postimg.cc/P538JrsZ/VIDA.jpg'
  },
  {
    title: 'TE DESCOLOCA',
    link: 'https://youtu.be/M3iXDEIxhUM?si=PtSKZpws-_-ytRbe',
    image: 'https://i.postimg.cc/wjfsMT8N/TE-DESCOLOCA-2-0.png'
  }
];

const PORTFOLIO_SONGS = [
  { title: 'QUERER', link: 'https://youtu.be/zr7UoXRszX4?si=xv4lYC3jNJC01_Hb', image: 'https://i.postimg.cc/pLGnrXb9/QUERER.png' },
  { title: 'DESPEJANDO', link: 'https://youtu.be/P3eTu8Ffxbo?si=9fXMLv25Nyb1JYEk', image: 'https://i.postimg.cc/9Q8q0F5F/DESPEJANDO.png' },
  { title: 'DESPIERTA', link: 'https://youtu.be/3jaGhcFQnCc?si=DRtzEiM4P-Hfokkl', image: 'https://i.postimg.cc/2ScBy8RV/DESPIERTA.png' },
  { title: 'DESHIELO', link: 'https://youtu.be/zJ_YxDmzQMU?si=P4xZZ-0_sdsR7XsP', image: 'https://i.postimg.cc/pLGnrXbV/DESHIELO.png' },
  { title: 'DESGASTE', link: 'https://youtu.be/bHkUATkTnEw?si=HD8E6lezUZmzSCCt', image: 'https://i.postimg.cc/SxTzRNFx/DESGASTE.png' },
  { title: 'DESPERDICIO', link: 'https://youtu.be/mWmWNXNs40A?si=2iNVkfEJuYw-RaTC', image: 'https://i.postimg.cc/bwC2rNcr/DESPERDICIO.png' },
  { title: 'DESORDEN', link: 'https://youtu.be/WTTD8fcOsRM?si=8lIMrsYCUon8CX3g', image: 'https://i.postimg.cc/hty7vPWG/DESORDEN.png' },
  { title: 'TENDENCIA', link: 'https://youtu.be/EEgdr5op93k?si=alwOmN3kBEg8F_g6', image: 'https://i.postimg.cc/sg6ZxDd7/TENDENCIA.png' },
  { title: 'HASTA LOS HUEVOS', link: 'https://youtu.be/aMRwuU2JQDA?si=Inr2q3aKc8qrLEPE', image: 'https://i.postimg.cc/NjJrFfqL/HASTA-LOS-HUEVOS.png' },
  { title: 'SOLO A VECE ME JODE', link: 'https://youtu.be/39Ph93EfJGY?si=s-N0-3wXhT-CTwdf', image: 'https://i.postimg.cc/wjfsMT8m/SOLO-A-VECES-ME-JODE.png' },
  { title: 'INTENCIÓN', link: 'https://youtu.be/B5AVMUgRe4o', image: 'https://i.postimg.cc/CL48ysc1/INTENCION.png' },
  { title: 'RABIA', link: 'https://youtu.be/17RMBHUurYs', image: 'https://i.postimg.cc/CL48ysc5/RABIA.png' },
  { title: 'UBÍCATE, LILA', link: 'https://youtu.be/g02RJj--ARM', image: 'https://i.postimg.cc/bNRnX9md/UBICATE-LILA.png' },
];

const SongCard = ({ title, link, image, size = "normal" }: { title: string, link: string, image: string, size?: "large" | "normal" }) => (
  <a 
    href={link} 
    target="_blank" 
    rel="noopener noreferrer"
    className={`group relative overflow-hidden rounded-lg border border-neutral-800 transition-all duration-500 hover:border-yellow-400/50 hover:scale-[1.02] ${size === "large" ? 'aspect-[21/9]' : 'aspect-video'}`}
  >
    <img 
      src={image} 
      alt={title} 
      className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent group-hover:opacity-0 transition-opacity duration-500" />
    <div className="absolute inset-0 flex items-center justify-center">
      <h4 className="text-white font-graffiti text-lg md:text-2xl uppercase tracking-[0.2em] drop-shadow-lg text-center px-4">
        {title}
      </h4>
    </div>
  </a>
);

export const BeatList: React.FC = () => {
  return (
    <div className="w-full space-y-24 py-8">
      {/* Social Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto px-4">
        {SOCIAL_LINKS.map((social) => (
          <a 
            key={social.name}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 bg-neutral-900/40 p-4 rounded-xl border border-neutral-800 hover:border-yellow-400 group transition-all"
          >
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center border border-neutral-800 group-hover:border-yellow-400/50">
               <div className="w-8 h-8 opacity-70 group-hover:opacity-100 transition-opacity">
                 <img src={ASSETS.LOGO} alt="Social Logo" className="w-full h-full object-contain filter grayscale invert brightness-200" />
               </div>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-graffiti text-sm tracking-widest">{social.name}</span>
              <span className="text-neutral-500 text-[10px] tracking-widest">{social.label}</span>
            </div>
          </a>
        ))}
      </div>

      {/* Highlights Section */}
      <div className="space-y-12">
        <div className="flex items-center gap-8">
          <div className="h-[1px] flex-1 bg-neutral-900" />
          <h3 className="text-sm md:text-base font-bold uppercase tracking-[0.5em] text-neutral-600 whitespace-nowrap">TEMAS DESTACADOS</h3>
          <div className="h-[1px] flex-1 bg-neutral-900" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
          {HIGHLIGHTED_SONGS.map(song => (
            <SongCard key={song.title} {...song} size="large" />
          ))}
        </div>
      </div>

      {/* Portfolio Section */}
      <div className="space-y-12">
        <div className="flex items-center gap-8">
          <div className="h-[1px] flex-1 bg-neutral-900" />
          <h3 className="text-sm md:text-base font-bold uppercase tracking-[0.5em] text-neutral-600 whitespace-nowrap">Portfolio Composiciones</h3>
          <div className="h-[1px] flex-1 bg-neutral-900" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-4">
          {PORTFOLIO_SONGS.map(song => (
            <SongCard key={song.title} {...song} />
          ))}
        </div>
      </div>
    </div>
  );
};