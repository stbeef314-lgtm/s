'use client';

import { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { regenerateSection } from '@/ai/flows/ai-powered-section-regeneration';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';

const RegenerateSectionSchema = z.object({
  appDescription: z.string().min(10, { message: 'Please provide a more detailed app description.' }),
  sectionDescription: z.string().min(10, { message: 'Please describe the section you want to regenerate.' }),
  stylePreferences: z.string().optional(),
});

type RegenerateSectionFormValues = z.infer<typeof RegenerateSectionSchema>;

export default function RegenerateSection() {
  const [open, setOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<{ regeneratedSectionCode: string; designExplanation: string } | null>(null);
  const { toast } = useToast();

  const form = useForm<RegenerateSectionFormValues>({
    resolver: zodResolver(RegenerateSectionSchema),
    defaultValues: {
      appDescription: 'A modern SaaS platform for project management.',
      sectionDescription: 'A hero section with a title, subtitle, and two CTA buttons.',
      stylePreferences: 'Futuristic dark theme with neon purple and blue accents.',
    },
  });

  async function onSubmit(data: RegenerateSectionFormValues) {
    setIsGenerating(true);
    setResult(null);
    try {
      const response = await regenerateSection(data);
      setResult(response);
    } catch (error) {
      console.error('Error regenerating section:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to regenerate section. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full justify-start gap-2 border-primary/50 text-primary hover:text-primary hover:bg-primary/10">
          <Wand2 className="size-4" />
          <span>Regenerate Section</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl flex items-center gap-2">
            <Wand2 className="text-primary" />
            AI-Powered Section Regeneration
          </DialogTitle>
          <DialogDescription>
            Describe the section you want to create or update, and let our AI handle the rest.
          </DialogDescription>
        </DialogHeader>
        <div className="grid flex-1 grid-cols-1 md:grid-cols-2 gap-6 overflow-hidden">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 flex flex-col">
              <FormField
                control={form.control}
                name="appDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>App Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., A modern SaaS platform for project management." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sectionDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Section to Regenerate</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., A hero section with a title, subtitle, and two CTA buttons." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="stylePreferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Style Preferences (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Minimalist, professional, pastel colors" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <Button type="submit" disabled={isGenerating} className="mt-auto">
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                   'Generate with AI'
                )}
              </Button>
            </form>
          </Form>

          <div className="flex flex-col overflow-hidden rounded-md border border-border bg-secondary">
             <ScrollArea className="h-full">
              <div className="p-4">
              {isGenerating && (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mb-4" />
                  <p className="font-semibold">AI is thinking...</p>
                  <p className="text-sm">Please wait while we generate your code.</p>
                </div>
              )}
              {!isGenerating && !result && (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                   <Wand2 className="h-10 w-10 mb-4 text-primary/50" />
                   <p className="font-semibold">Awaiting Generation</p>
                   <p className="text-sm">Your regenerated code will appear here.</p>
                </div>
              )}
              {result && (
                <div className="space-y-4">
                  <div>
                    <h3 className="font-headline text-lg mb-2">Design Explanation</h3>
                    <p className="text-sm text-muted-foreground">{result.designExplanation}</p>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-headline text-lg mb-2">Generated Code</h3>
                    <pre className="bg-background p-3 rounded-md text-xs font-code overflow-x-auto">
                      <code>{result.regeneratedSectionCode}</code>
                    </pre>
                  </div>
                </div>
              )}
              </div>
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
