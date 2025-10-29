import { ReliefButtonPage } from '@/components/ReliefButtonPage';

export default function Home() {
  return (
    <div className="container relative">
      <section className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center py-20 md:py-28">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          Welcome to <span className="text-accent">Relief Button</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
          Your personal space for calm and relaxation. Press the button to begin your journey to a more peaceful state of mind.
        </p>
      </section>
      <ReliefButtonPage />
    </div>
  );
}
