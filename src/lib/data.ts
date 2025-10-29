export type RelaxationTechnique = {
  title: string;
  description: string;
  type: 'Breathing' | 'Visualization' | 'Affirmation' | 'Mindfulness';
};

export const relaxationTechniques: RelaxationTechnique[] = [];

export const tensMilestoneMessages: string[] = [
  "NICE!", "AWESOME!", "KEEP GOING!", "YOU ROCK!", "SWEET!", "COOL!", "GREAT!", "SUPER!", "RAD!", "FAB!", "WOW!", "AMAZING!", "EXCELLENT!", "FANTASTIC!", "SPLENDID!", "MARVELOUS!",
];

export const hundredsMilestoneMessages: string[] = [
  "JACKPOT!", "MEGA HIT!", "ULTRA COMBO!", "GODLIKE!", "LEGENDARY!", "MYTHICAL!", "DIVINE!", "UNSTOPPABLE!", "SUPREME!", "TRANSCENDENT!", "COSMIC!", "ETHEREAL!", "CELESTIAL!", "GALACTIC!", "NEBULA!", "SUPERNOVA!", "BIG BANG!", "HIGH SCORE!", "LEVEL UP!", "MASTER!", "CHAMPION!", "VICTORY!", "PERFECT!", "INCREDIBLE!", "PHENOMENAL!", "MONUMENTAL!", "ASTRONOMICAL!",
];

export const thousandsMilestoneMessages: string[] = [
  "FIRECRACKER!", "KABOOM!", "GALAXY BRAIN!", "TO THE MOON!", "4TH DIMENSION!", "ZENITH!", "APEX!", "PEAK HUMAN!", "OVER 9000!"
];


export type AudioTrack = {
  id: string;
  title: string;
  description: string;
  type: 'Meditation' | 'Soundscape';
  duration: string;
  imageId: string;
};

export const audioTracks: AudioTrack[] = [
  {
    id: 'track-1',
    title: 'Morning Gratitude Meditation',
    description: 'Start your day with a clear and positive mind by focusing on gratitude.',
    type: 'Meditation',
    duration: '10 min',
    imageId: 'audio-1',
  },
  {
    id: 'track-2',
    title: 'Gentle Ocean Waves',
    description: 'Let the soothing sound of ocean waves wash away your stress and tension.',
    type: 'Soundscape',
    duration: '15 min',
    imageId: 'audio-2',
  },
  {
    id: 'track-3',
    title: 'Body Scan for Deep Sleep',
    description: 'A guided body scan to help you relax completely and prepare for a restful sleep.',
    type: 'Meditation',
    duration: '20 min',
    imageId: 'audio-3',
  },
  {
    id: 'track-4',
    title: 'Rainforest Ambience',
    description: 'Immerse yourself in the calming sounds of a lush rainforest.',
    type: 'Soundscape',
    duration: '30 min',
    imageId: 'audio-4',
  },
  {
    id: 'track-5',
    title: 'Mindful Breathing',
    description: 'A short meditation focused on the anchor of your breath to bring you to the present moment.',
    type: 'Meditation',
    duration: '5 min',
    imageId: 'audio-5',
  },
    {
    id: 'track-6',
    title: 'Crackling Fireplace',
    description: 'Cozy up to the warm and comforting sound of a crackling fire.',
    type: 'Soundscape',
    duration: '25 min',
    imageId: 'audio-6',
  },
];
