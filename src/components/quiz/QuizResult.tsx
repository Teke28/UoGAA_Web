import React from 'react';
import { QuizCheckResponse, QuizGenerateResponse, QuizAnswer } from '../../types/quiz.types';
import { CheckCircle2, XCircle, GraduationCap, Award, RefreshCcw } from 'lucide-react';
import { Button } from '../ui/Button';

interface QuizResultProps {
  quiz: QuizGenerateResponse;
  result: QuizCheckResponse;
  studentAnswers: QuizAnswer[];
  onReset: () => void;
}

export const QuizResult: React.FC<QuizResultProps> = ({
  quiz,
  result,
  studentAnswers,
  onReset,
}) => {
  const correctPercent = Math.round((result.score / result.total_questions) * 100);

  const getScoreGreeting = (percent: number) => {
    if (percent === 100) return 'Perfect Score! Magnificent Work!';
    if (percent >= 80) return 'Superb effort! Excellent understanding!';
    if (percent >= 50) return 'Good attempt! Let’s keep reviewing course material.';
    return 'Study up and try again! RAG tutoring helps build understanding.';
  };

  return (
    <div id="quiz-result" className="max-w-3xl mx-auto space-y-6 animate-zoom-in">
      {/* Top Banner Grade Visual */}
      <div className="bg-stone-900 text-white rounded-2xl p-6 md:p-8 shadow-lg text-center relative overflow-hidden flex flex-col items-center">
        <div className="absolute right-[-20px] top-[-20px] w-40 h-40 bg-amber-500/10 rounded-full blur-2xl" />
        <div className="absolute left-[-20px] bottom-[-20px] w-40 h-40 bg-amber-500/10 rounded-full blur-2xl" />

        <div className="bg-amber-600 p-3 rounded-full shadow-inner text-white mb-4 animate-bounce">
          <Award className="h-8 w-8" />
        </div>

        <h3 className="text-base font-bold uppercase tracking-widest text-amber-500">Grading Ledger Card</h3>
        <p className="text-2xl font-black mt-2 font-mono tracking-tight">
          {result.score} / {result.total_questions}
        </p>
        <p className="text-sm font-semibold tracking-wide text-stone-200 mt-1">{correctPercent}% Correct</p>

        <h4 className="text-xs md:text-sm text-stone-400 font-medium italic mt-3 max-w-md px-4">
          "{getScoreGreeting(correctPercent)}"
        </h4>
      </div>

      {/* Structured feedback breakdown */}
      <div className="space-y-4">
        {quiz.questions.map((q, idx) => {
          const feedback = result.feedbacks.find((fb) => fb.question_id === q.id);
          const studentAns = studentAnswers.find((ans) => ans.question_id === q.id);
          const isCorrect = feedback?.is_correct ?? false;

          return (
            <div
              key={q.id}
              className={`p-5 rounded-2xl border transition-all ${
                isCorrect
                  ? 'bg-green-50/40 border-green-200'
                  : 'bg-red-50/40 border-red-200'
              }`}
            >
              <div className="flex justify-between gap-4">
                <h4 className="text-xs md:text-sm font-bold text-stone-800 leading-relaxed">
                  {idx + 1}. {q.question}
                </h4>
                <div className="shrink-0 select-none">
                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-green-700 uppercase bg-green-100/50 px-2.5 py-0.5 rounded-full">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-red-700 uppercase bg-red-100/50 px-2.5 py-0.5 rounded-full">
                      <XCircle className="h-3.5 w-3.5" /> Incorrect
                    </span>
                  )}
                </div>
              </div>

              {/* Options lists */}
              <div className="space-y-2 mt-4">
                {q.options.map((opt) => {
                  const isSelected = studentAns?.selected_option === opt;
                  const isCorrectAnswer = feedback?.correct_option === opt;

                  let borderClass = 'border-stone-150 bg-white text-stone-700';
                  if (isSelected && isCorrect) {
                    borderClass = 'border-green-600 bg-green-50/80 text-green-800 font-semibold';
                  } else if (isSelected && !isCorrect) {
                     borderClass = 'border-red-650 bg-red-50/80 text-red-800 font-semibold';
                  } else if (isCorrectAnswer) {
                     borderClass = 'border-green-600 bg-green-50 text-green-850 font-semibold';
                  }

                  return (
                    <div
                      key={opt}
                      className={`px-4 py-2.5 rounded-xl border text-xs flex items-center justify-between ${borderClass}`}
                    >
                      <span>{opt}</span>
                      {isSelected && (
                        <span className="text-[9px] uppercase tracking-wider font-bold opacity-75">Your Choice</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* AI Explanation details */}
              {feedback?.explanation && (
                <div className="mt-4 p-3 bg-stone-50 border border-stone-200 rounded-xl leading-relaxed text-xs text-stone-600">
                  <span className="font-bold text-amber-700 block uppercase text-[9px] tracking-wider mb-1">Counsellor Notes</span>
                  {feedback.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Button footer resetting layout */}
      <div className="flex justify-center pt-4">
        <Button
          onClick={onReset}
          variant="primary"
          className="uppercase tracking-wider text-xs px-6 py-3 font-semibold rounded-xl"
        >
          <RefreshCcw className="h-4 w-4 mr-2" /> Take Another Quiz
        </Button>
      </div>
    </div>
  );
};

export default QuizResult;
