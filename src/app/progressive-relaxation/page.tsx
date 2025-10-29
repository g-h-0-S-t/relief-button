import { ProgressiveRelaxationForm } from '@/components/ProgressiveRelaxationForm';
import { Press_Start_2P } from 'next/font/google';

const pressStart2P = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
});


export default function ProgressiveRelaxationPage() {
  return (
    <div className={`container py-12 ${pressStart2P.className}`}>
      <section className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl md:text-5xl lg:text-6xl font-headline text-glow">
          Progressive Relaxation
        </h1>
        <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-xl">
          Create a personalized relaxation script to guide you to calm.
        </p>
      </section>
      <ProgressiveRelaxationForm />
    </div>
  );
}
