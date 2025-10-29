import { BrainCircuit, Eye, MessageSquareHeart, Waves, Wind, Scan } from 'lucide-react';

export const techniqueIcons: Record<string, React.ReactNode> = {
  Breathing: <Wind className="h-6 w-6" />,
  Visualization: <Eye className="h-6 w-6" />,
  Affirmation: <MessageSquareHeart className="h-6 w-6" />,
  Mindfulness: <Scan className="h-6 w-6" />,
};

export const audioIcons: Record<string, React.ReactNode> = {
  Meditation: <BrainCircuit className="h-5 w-5" />,
  Soundscape: <Waves className="h-5 w-5" />,
};
