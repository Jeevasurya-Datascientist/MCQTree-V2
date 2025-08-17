'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  generateMcqFromPastedText,
  GenerateMcqFromPastedTextOutput,
} from '@/ai/flows/generate-mcq-from-pasted-text';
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
import { Textarea } from '@/components/ui/textarea';
import { Slider } from '@/components/ui/slider';
import { Wand2, Loader2, CheckCircle, XCircle, BrainCircuit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  pastedText: z.string().min(100, {
    message: 'Please paste at least 100 characters of text.',
  }),
  numberOfQuestions: z.number().min(1).max(10),
  difficulty: z.object({
    easy: z.number().min(0).max(100),
    medium: z.number().min(0).max(100),
    hard: z.number().min(0).max(100),
  }),
});

type FormData = z.infer<typeof formSchema>;

export function CreateMcqForm() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [generatedMcqs, setGeneratedMcqs] =
    useState<GenerateMcqFromPastedTextOutput | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pastedText: '',
      numberOfQuestions: 4,
      difficulty: {
        easy: 30,
        medium: 40,
        hard: 30,
      },
    },
  });

  function onSubmit(values: FormData) {
    startTransition(async () => {
      setGeneratedMcqs(null);
      const totalDifficulty = values.difficulty.easy + values.difficulty.medium + values.difficulty.hard;
      if (totalDifficulty === 0) {
        toast({
          title: 'Error',
          description: 'Total difficulty distribution cannot be zero.',
          variant: 'destructive',
        });
        return;
      }
      
      const result = await generateMcqFromPastedText({
        pastedText: values.pastedText,
        numberOfQuestions: values.numberOfQuestions,
        difficultyDistribution: {
          easy: values.difficulty.easy / totalDifficulty,
          medium: values.difficulty.medium / totalDifficulty,
          hard: values.difficulty.hard / totalDifficulty,
        }
      });
      if (result.mcqs) {
        setGeneratedMcqs(result);
        toast({
          title: 'Success!',
          description: `Generated ${result.mcqs.length} questions.`,
        });
      } else {
        toast({
          title: 'Error',
          description: 'Failed to generate questions. Please try again.',
          variant: 'destructive',
        });
      }
    });
  }

  return (
    <div className="space-y-8">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="pastedText"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg font-semibold">Source Text</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Paste the content you want to create questions from here..."
                    className="min-h-[200px] resize-y"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid gap-8 md:grid-cols-2">
            <FormField
                control={form.control}
                name="numberOfQuestions"
                render={({ field }) => (
                <FormItem>
                    <FormLabel className="text-lg font-semibold">Number of Questions: {field.value}</FormLabel>
                    <FormControl>
                    <Slider
                        min={1}
                        max={10}
                        step={1}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                    />
                    </FormControl>
                </FormItem>
                )}
            />
            <div className="space-y-4">
                <h3 className="text-lg font-semibold">Difficulty Distribution</h3>
                <FormField
                    control={form.control}
                    name="difficulty.easy"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Easy: {field.value}%</FormLabel>
                        <FormControl>
                            <Slider min={0} max={100} step={10} value={[field.value]} onValueChange={(vals) => field.onChange(vals[0])}/>
                        </FormControl>
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="difficulty.medium"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Medium: {field.value}%</FormLabel>
                        <FormControl>
                            <Slider min={0} max={100} step={10} value={[field.value]} onValueChange={(vals) => field.onChange(vals[0])}/>
                        </FormControl>
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="difficulty.hard"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Hard: {field.value}%</FormLabel>
                        <FormControl>
                            <Slider min={0} max={100} step={10} value={[field.value]} onValueChange={(vals) => field.onChange(vals[0])}/>
                        </FormControl>
                    </FormItem>
                    )}
                />
            </div>
          </div>
          

          <Button type="submit" disabled={isPending} size="lg" className="w-full">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-4 w-4" />
                Generate Questions
              </>
            )}
          </Button>
        </form>
      </Form>
      
      {isPending && (
          <div className="text-center p-8 border-2 border-dashed rounded-lg">
              <BrainCircuit className="mx-auto h-12 w-12 animate-pulse text-primary"/>
              <p className="mt-4 text-lg font-semibold">AI is thinking...</p>
              <p className="text-muted-foreground">Generating your questions, please wait a moment.</p>
          </div>
      )}

      {generatedMcqs && generatedMcqs.mcqs.length > 0 && (
        <div className="space-y-4">
            <Separator />
            <h2 className="text-2xl font-headline font-bold">Generated Questions</h2>
            <Accordion type="single" collapsible className="w-full">
            {generatedMcqs.mcqs.map((mcq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>
                    <div className="flex items-center gap-4 text-left">
                        <span className="font-semibold">{index + 1}.</span>
                        <p>{mcq.question}</p>
                    </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                    <ul className="space-y-2 pl-6">
                        {mcq.options.map((option, optIndex) => {
                            const isCorrect = mcq.correctAnswer.includes(option);
                            return (
                            <li key={optIndex} className="flex items-center gap-2">
                                {isCorrect ? <CheckCircle className="h-5 w-5 text-green-500"/> : <XCircle className="h-5 w-5 text-destructive"/> }
                                <span className={isCorrect ? 'font-semibold' : ''}>{option}</span>
                            </li>
                            );
                        })}
                    </ul>
                    {mcq.explanation && (
                        <div>
                            <h4 className="font-semibold">Explanation:</h4>
                            <p className="text-sm text-muted-foreground">{mcq.explanation}</p>
                        </div>
                    )}
                    <div className="flex gap-2">
                        <Badge variant={
                            mcq.difficulty === 'Easy' ? 'secondary' : mcq.difficulty === 'Medium' ? 'outline' : 'default'
                        }>Difficulty: {mcq.difficulty}</Badge>
                        {mcq.topicTags?.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                    </div>
                </AccordionContent>
                </AccordionItem>
            ))}
            </Accordion>
        </div>
      )}
    </div>
  );
}
