import { ProgressiveRelaxationForm } from '@/components/ProgressiveRelaxationForm';

export default function ProgressiveRelaxationPage() {
  return (
    <div className="container mx-auto max-w-4xl py-10 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline sm:text-5xl">AI-Powered Progressive Relaxation</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Generate a personalized progressive muscle relaxation script tailored to your specific needs and preferences.
        </p>
      </div>
      <ProgressiveRelaxationForm />
    </div>
  );
}
