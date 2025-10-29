import { ReliefButtonPage } from '@/components/ReliefButtonPage';

export default function Home() {
  return (
    <div className={`container relative flex-1 flex flex-col justify-center items-center`}>
      <section className="mx-auto flex max-w-2xl flex-col items-center justify-center text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Relief Button
        </h1>
        <p className="mt-6 text-lg text-muted-foreground md:text-xl">
          Your personal space for calm. Press the button.
        </p>
      </section>
      <ReliefButtonPage />
    </div>
  );
}
