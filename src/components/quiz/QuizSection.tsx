import { ArrowRight, CheckCircle2, RotateCcw, SkipForward } from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../../data/presentationData';
import { QuizQuestion } from './QuizQuestion';

interface QuizSectionProps {
  onContinueToAES: () => void;
}

export function QuizSection({ onContinueToAES }: QuizSectionProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D'>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[questionIndex];
  const selectedOption = answers[currentQuestion.id] ?? null;

  const handleSelectOption = (option: 'A' | 'B' | 'C' | 'D') => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: option,
    }));
  };

  const handleNextQuestion = () => {
    if (questionIndex < QUIZ_QUESTIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleRestartQuiz = () => {
    setAnswers({});
    setQuestionIndex(0);
    setCompleted(false);
  };

  const correctCount = QUIZ_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctAnswer
  ).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-sm font-medium text-[#22D3EE]">Sesi Interaktif Audiens</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight">
            Seberapa Paham Kamu Sejauh Ini?
          </h2>
          <p className="text-base text-[#94A3B8]">
            Yuk, coba jawab tiga pertanyaan ringan berikut!
          </p>
        </div>

        {!completed && (
          <button
            type="button"
            onClick={onContinueToAES}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 bg-[#101A2B] text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-600 transition-colors shrink-0 cursor-pointer self-start sm:self-auto"
          >
            <span>Lewati Quiz</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {!completed ? (
        <QuizQuestion
          questionData={currentQuestion}
          questionNumber={questionIndex + 1}
          totalQuestions={QUIZ_QUESTIONS.length}
          selectedOption={selectedOption}
          onSelectOption={handleSelectOption}
          onNextQuestion={handleNextQuestion}
        />
      ) : (
        <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <div className="space-y-2 max-w-lg mx-auto">
            <div className="text-sm font-mono text-[#22D3EE] tabular-nums">
              Hasil Kuis: {correctCount} dari {QUIZ_QUESTIONS.length} pertanyaan tepat
            </div>
            <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
              Bagus! Sekarang kita masuk ke inti pembahasan, yaitu Algoritma AES.
            </h3>
            <p className="text-sm text-[#94A3B8]">
              Fondasi tentang plaintext, ciphertext, secret key, dan kriptografi simetris sudah siap untuk mempelajari cara kerja AES.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestartQuiz}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-700 bg-[#162338] text-sm font-medium text-[#F8FAFC] hover:bg-[#1E2E48] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>

            <button
              type="button"
              onClick={onContinueToAES}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <span>Lanjut ke Algoritma AES</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
