import React, { useState } from 'react';
import { useQuiz } from '../hooks/useQuiz';
import { useChat } from '../hooks/useChat';
import Sidebar from '../components/layout/Sidebar';
import QuizForm from '../components/quiz/QuizForm';
import QuizResult from '../components/quiz/QuizResult';
import { Button } from '../components/ui/Button';
import { QuizAnswer } from '../types/quiz.types';
import { Brain, HelpCircle, CheckCircle, Award, Compass, Sparkles, BookOpen } from 'lucide-react';
import { toast } from '../components/ui/Toast';

export const QuizPage: React.FC = () => {
  const { activeQuiz, quizResult, generateQuiz, isGeneratingQuiz, checkQuiz, isCheckingQuiz, resetQuiz } = useQuiz();
  const { activeSessionId } = useChat();

  // Keep state matching student options
  const [selectedAnswers, setSelectedAnswers] = useState<QuizAnswer[]>([]);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleStartGeneration = (data: { topic: string; difficulty: 'easy' | 'medium' | 'hard'; num_questions: number }) => {
    // Inject the active session ID to base questions on indexed RAG contexts
    generateQuiz({
      session_id: activeSessionId || 'default_quiz_workspace_id',
      topic: data.topic,
      difficulty: data.difficulty,
      num_questions: data.num_questions,
    });
    setSelectedAnswers([]);
  };

  const handleSelectOption = (qid: string, opt: string) => {
    setSelectedAnswers((prev) => {
      const filtered = prev.filter((ans) => ans.question_id !== qid);
      return [...filtered, { question_id: qid, selected_option: opt }];
    });
  };

  const handleSubmitEvaluation = () => {
    if (!activeQuiz) return;
    if (selectedAnswers.length < activeQuiz.questions.length) {
      toast.error('Please answer all evaluation questions before submitting.');
      return;
    }

    checkQuiz({
      quiz_id: activeQuiz.quiz_id,
      answers: selectedAnswers,
    });
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col overflow-hidden">

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        <main className="flex-1 overflow-y-auto px-4 py-10 select-none">
          <div className="max-w-4xl w-full mx-auto">
        
        {!activeQuiz && !quizResult && (
          <div className="space-y-6">
            {/* Upper Info Greeting */}
            <div className="text-center space-y-2 mb-8">
              <h2 className="text-xl md:text-2xl font-black uppercase text-slate-900 tracking-tight">AI Tutoring & Quizzes</h2>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                Analyze your comprehension of Gondar academic subjects using AI
              </p>
            </div>

            <QuizForm
              onGenerate={handleStartGeneration}
              isGenerating={isGeneratingQuiz}
            />
          </div>
        )}

        {activeQuiz && !quizResult && (
          <div className="space-y-6 max-w-2xl mx-auto animate-zoom-in">
            {/* Exam Heading indicators */}
            <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-850 flex justify-between items-center shadow-lg">
              <div>
                <span className="text-[10px] bg-blue-600 text-white font-extrabold px-2.5 py-1 rounded-full select-none uppercase tracking-wide">Examination Active</span>
                <h3 className="text-xs md:text-sm font-bold text-slate-200 mt-2.5 truncate max-w-[210px] md:max-w-md">{activeQuiz.title}</h3>
              </div>
              <span className="text-[10px] font-mono font-bold text-blue-400 shrink-0">
                {selectedAnswers.length} / {activeQuiz.questions.length} Answered
              </span>
            </div>

            {/* Questions Checklist */}
            <div className="space-y-4">
              {activeQuiz.questions.map((q, idx) => {
                const chosen = selectedAnswers.find((ans) => ans.question_id === q.id)?.selected_option;

                return (
                  <div key={q.id} className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-4">
                    <h4 className="text-xs md:text-sm font-bold text-slate-800 leading-relaxed">
                      {idx + 1}. {q.question}
                    </h4>

                    {/* Options list */}
                    <div className="grid grid-cols-1 gap-2.5">
                      {q.options.map((opt) => {
                        const isSelected = chosen === opt;
                        return (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => handleSelectOption(q.id, opt)}
                            className={`w-full text-left px-4 py-3 rounded-xl border text-xs cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-blue-50 border-blue-600 text-blue-950 font-bold shadow-xs'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Bottom Submit */}
            <div className="flex justify-end pt-3">
              <Button
                onClick={handleSubmitEvaluation}
                isLoading={isCheckingQuiz}
                variant="primary"
                className="px-6 py-2.5 rounded-xl uppercase tracking-wider text-xs font-semibold shadow-sm"
              >
                Submit exam for grading
              </Button>
            </div>
          </div>
        )}

        {quizResult && activeQuiz && (
          <QuizResult
            quiz={activeQuiz}
            result={quizResult}
            studentAnswers={selectedAnswers}
            onReset={resetQuiz}
          />
        )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default QuizPage;
