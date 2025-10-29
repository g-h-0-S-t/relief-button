import { ReliefButtonPage } from '@/components/ReliefButtonPage';
import { Press_Start_2P } from 'next/font/google';

const pressStart2P = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
});

export default function Home() {
  return (
    <div className={`container relative flex-1 flex flex-col justify-center ${pressStart2P.className}`}>
      <section className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center">
        <h1 className="text-3xl font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline text-glow">
          Relief Button
        </h1>
        <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-xl">
          Your personal space for calm. Press the button.
        </p>
      </section>
      <ReliefButtonPage />
    </div>
  );
}
