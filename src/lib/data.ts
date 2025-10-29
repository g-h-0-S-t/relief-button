export const tensMilestoneMessages: string[] = [
  "Keep going.", "You're doing great.", "A small step.", "Breathe.", "Well done.", "Nice work.", "One more.", "Focus.", "Calm.",
];

export const hundredsMilestoneMessages: string[] = [
  "A moment of peace.", "Finding your center.", "A wave of calm.", "Clarity unfolds.", "You are resilient.", "Serenity achieved.", "A quiet mind.",
];

export const thousandsMilestoneMessages: string[] = [
  "True tranquility.", "You've found your peace.", "A profound stillness.", "Your own quiet space.", "Master of calm."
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
