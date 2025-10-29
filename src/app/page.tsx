import { ReliefButtonPage } from '@/components/ReliefButtonPage';
import { RainbowText } from '@/components/RainbowText';

export default function Home() {
  return (
    <div className={`container relative flex-1 flex flex-col justify-center items-center`}>
      <section className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center">
        <RainbowText text="Relief Button" className="text-3xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-display" />
        <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-xl">
          Your personal space for calm. Press the button.
        </p>
      </section>
      <ReliefButtonPage />
    </div>
  );
}
