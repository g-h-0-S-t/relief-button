export type RelaxationTechnique = {
  title: string;
  description: string;
  type: 'Breathing' | 'Visualization' | 'Affirmation' | 'Mindfulness';
};

export const relaxationTechniques: RelaxationTechnique[] = [
  {
    title: '4-7-8 Breathing',
    description:
      'A simple yet powerful breathing technique to calm your nervous system. Inhale through your nose for 4 seconds, hold your breath for 7 seconds, and exhale slowly through your mouth for 8 seconds. Repeat this cycle 3-4 times.',
    type: 'Breathing',
  },
  {
    title: 'Peaceful Place Visualization',
    description:
      'Close your eyes and imagine a place where you feel completely safe and at peace. It could be a real place or an imaginary one. Focus on the details: what do you see, hear, smell, and feel? Spend a few moments there.',
    type: 'Visualization',
  },
  {
    title: 'Positive Self-Affirmation',
    description:
      'Repeat a positive statement to yourself, such as "I am calm and in control" or "I can handle whatever comes my way." Say it slowly and believe in the words. This helps to reframe negative thought patterns.',
    type: 'Affirmation',
  },
  {
    title: 'Mindful Observation',
    description:
      'Pick an object in your immediate surroundings and observe it without judgment. Notice its color, texture, shape, and any other details. This simple practice grounds you in the present moment and quiets a busy mind.',
    type: 'Mindfulness',
  },
  {
    title: 'Square Breathing',
    description:
      'Visualize a square. Inhale for a count of 4 as you trace the first side. Hold your breath for 4 as you trace the second side. Exhale for 4 on the third side. Hold for 4 on the final side. Repeat.',
    type: 'Breathing',
  },
];

export const milestoneMessages: { [key: number]: string } = {
  10: "You've taken 10 steps towards calm. Well done!",
  25: '25 moments of peace. You are doing great!',
  50: "50 presses! You're building a wonderful habit of self-care.",
  100: "Wow, 100! You're a true champion of tranquility.",
  200: '200 clicks! Your commitment to your well-being is inspiring.',
  500: "500 moments of relief. You've created a powerful anchor for peace.",
  1000: 'An incredible 1000 presses! You are a master of finding calm.',
};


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
