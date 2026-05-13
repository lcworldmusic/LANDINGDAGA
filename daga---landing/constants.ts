import { Beat } from './types';

export const ASSETS = {
  LOGO: 'https://i.postimg.cc/sfmFRQkq/Diseno-sin-titulo-(8).jpg',
  BANNER: 'https://i.postimg.cc/Z51FQHVC/BANNER-WEB.png',
};

// Mock data for beats
export const BEATS: Beat[] = [
  {
    id: '1',
    title: 'MIDNIGHT DRIVE',
    bpm: 140,
    key: 'Cm',
    price: 29.99,
    tags: ['Trap', 'Dark', 'Night'],
    coverUrl: 'https://picsum.photos/300/300?random=1',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    producer: 'LC MUSIC WORLD'
  },
  {
    id: '2',
    title: 'SUMMER VIBES',
    bpm: 95,
    key: 'G Maj',
    price: 29.99,
    tags: ['Reggaeton', 'Chill', 'Happy'],
    coverUrl: 'https://picsum.photos/300/300?random=2',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    producer: 'LC MUSIC WORLD'
  },
  {
    id: '3',
    title: 'WAR ZONE',
    bpm: 130,
    key: 'Fm',
    price: 29.99,
    tags: ['Drill', 'Aggressive', 'Hard'],
    coverUrl: 'https://picsum.photos/300/300?random=3',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    producer: 'LC MUSIC WORLD'
  },
  {
    id: '4',
    title: 'BROKEN HEART',
    bpm: 85,
    key: 'Am',
    price: 29.99,
    tags: ['R&B', 'Sad', 'Piano'],
    coverUrl: 'https://picsum.photos/300/300?random=4',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    producer: 'LC MUSIC WORLD'
  },
  {
    id: '5',
    title: 'SKY HIGH',
    bpm: 150,
    key: 'D#m',
    price: 29.99,
    tags: ['Hyperpop', 'Fast', 'Synth'],
    coverUrl: 'https://picsum.photos/300/300?random=5',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    producer: 'LC MUSIC WORLD'
  },
  {
    id: '6',
    title: 'OLD SCHOOL FLOW',
    bpm: 90,
    key: 'Em',
    price: 29.99,
    tags: ['Boom Bap', 'Classic', 'Jazz'],
    coverUrl: 'https://picsum.photos/300/300?random=6',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
    producer: 'LC MUSIC WORLD'
  }
];