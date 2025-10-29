import { ProgressiveRelaxationForm } from '@/components/ProgressiveRelaxationForm';
import { RainbowText } from '@/components/RainbowText';

export default function ProgressiveRelaxationPage() {
  return (
    <div className={`container flex-1 flex flex-col justify-center items-center py-12 text-center`}>
      <section className="mx-auto flex max-w-4xl flex-col items-center justify-center text-center mb-12">
        <RainbowText text="Progressive Relaxation" className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl font-display" />
        <p className="mt-6 max-w-2xl text-base text-muted-foreground md:text-xl">
          Create a personalized relaxation script to guide you to calm.
        </p>
      </section>
      <ProgressiveRelaxationForm />
    </div>
  );
}
