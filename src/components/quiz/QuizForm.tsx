import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { BrainCircuit, BookOpen, Layers } from 'lucide-react';

const quizFormSchema = z.object({
  topic: z.string().min(2, 'Please enter a topic of at least 2 characters'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  num_questions: z.number().min(1).max(20),
});

interface QuizFormProps {
  onGenerate: (data: { topic: string; difficulty: 'easy' | 'medium' | 'hard'; num_questions: number }) => void;
  isGenerating?: boolean;
}

export const QuizForm: React.FC<QuizFormProps> = ({ onGenerate, isGenerating = false }) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(quizFormSchema),
    defaultValues: {
      topic: 'University of Gondar Academic Orientation',
      difficulty: 'medium' as const,
      num_questions: 3,
    },
  });

  const watchDifficulty = watch('difficulty');

  return (
    <form
      onSubmit={handleSubmit((data) => onGenerate(data as any))}
      id="quiz-form"
      className="bg-white border border-stone-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-6 max-w-2xl mx-auto"
    >
      <div className="flex items-center gap-3.5 border-b border-stone-100 pb-5">
        <div className="bg-amber-100 p-2.5 rounded-xl text-amber-800 shadow-inner">
          <BrainCircuit className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm md:text-base font-bold text-stone-800">Generate AI Study Quiz</h3>
          <p className="text-[11px] text-stone-400 mt-0.5">UoGAA uses your uploaded document vaults to generate custom questions.</p>
        </div>
      </div>

      {/* Target topic keyword */}
      <Input
        label="Test Topic / Subject Areas"
        placeholder="e.g. Database Normalization, Gondar CS401 Exam preparation"
        error={errors.topic?.message}
        {...register('topic')}
      />

      {/* Difficulty select buttons */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase text-stone-600 transition-colors">Target Difficulty Grade</label>
        <div className="grid grid-cols-3 gap-2">
          {['easy', 'medium', 'hard'].map((lvl) => {
            const isSelected = watchDifficulty === lvl;
            return (
              <button
                type="button"
                key={lvl}
                onClick={() => setValue('difficulty', lvl as any)}
                className={`py-2 px-4 rounded-xl text-xs font-bold capitalize transition-all border outline-none select-none cursor-pointer ${
                  isSelected
                    ? 'bg-stone-900 border-stone-900 text-white shadow-md'
                    : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                {lvl}
              </button>
            );
          })}
        </div>
      </div>

      {/* Number of questions selector */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-semibold uppercase text-stone-600">Question Volume</label>
        <select
          {...register('num_questions', { valueAsNumber: true })}
          className="w-full px-3 py-2 bg-white border border-stone-200 rounded-xl text-sm focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 outline-none"
        >
          <option value={3}>3 Questions (Recommended - Instant)</option>
          <option value={5}>5 Questions (Comprehensive)</option>
          <option value={10}>10 Questions (Complete Test)</option>
        </select>
        {errors.num_questions && <p className="text-xs text-red-500 mt-1">{errors.num_questions.message}</p>}
      </div>

      {/* Submit generation action */}
      <div className="pt-3 border-t border-stone-100 flex justify-end">
        <Button
          type="submit"
          variant="primary"
          isLoading={isGenerating}
          className="px-6 py-2.5 rounded-xl font-bold uppercase tracking-wider text-xs shadow-sm"
        >
          Generate Custom Assessment
        </Button>
      </div>
    </form>
  );
};

export default QuizForm;
