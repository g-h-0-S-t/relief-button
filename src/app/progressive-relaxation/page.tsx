import { ProgressiveRelaxationForm } from '@/components/ProgressiveRelaxationForm';

export default function ProgressiveRelaxationPage() {
  return (
    <div className={`container flex-1 flex flex-col justify-center items-center py-12 text-center`}>
      <section className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center mb-12">
        <h1 className="text-3xl font-bold tracking-tighter text-foreground sm:text-4xl md:text-5xl lg:text-6xl text-glow font-display">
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
