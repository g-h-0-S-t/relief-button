'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';
import { generateProgressiveRelaxationScript } from '@/ai/flows/generate-progressive-relaxation-script';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from './ui/scroll-area';

const formSchema = z.object({
  userDetails: z.string().min(10, 'Please provide a few more details to help us personalize your script.'),
  durationPreference: z.string({ required_error: 'Please select a duration.' }),
  focusAreaPreference: z.string().min(3, 'Please specify at least one focus area.'),
});

export function ProgressiveRelaxationForm() {
  const [script, setScript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userDetails: '',
      durationPreference: 'Medium (10-15 minutes)',
      focusAreaPreference: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setScript('');
    try {
      const result = await generateProgressiveRelaxationScript(values);
      setScript(result.relaxationScript);
    } catch (error) {
      console.error('Error generating script:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Failed to generate the relaxation script. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-12 md:grid-cols-1 w-full max-w-4xl text-left">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Create Your Script</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="userDetails"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Details</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I'm a 35-year-old software developer with some shoulder tension."
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Share a little about yourself (age, occupation, physical state) for better personalization.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid gap-8 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="durationPreference"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Preferred Duration</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a duration" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Short (5-10 minutes)">Short (5-10 minutes)</SelectItem>
                          <SelectItem value="Medium (10-15 minutes)">Medium (10-15 minutes)</SelectItem>
                          <SelectItem value="Long (15-20 minutes)">Long (15-20 minutes)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="focusAreaPreference"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Focus Areas</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Neck, shoulders, lower back" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex justify-center">
                <Button type="submit" disabled={isLoading} size="lg" className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  Generate Script
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <AnimatePresence>
        {(isLoading || script) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-center">Your Personalized Script</CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <div className="flex flex-col items-center justify-center space-y-4 p-8">
                    <Loader2 className="h-8 w-8 animate-spin text-accent" />
                    <p className="text-muted-foreground">Crafting your relaxation journey...</p>
                  </div>
                ) : (
                   <ScrollArea className="h-72 w-full">
                    <div className="prose prose-lg max-w-none text-foreground whitespace-pre-wrap p-1">
                        {script}
                    </div>
                   </ScrollArea>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
