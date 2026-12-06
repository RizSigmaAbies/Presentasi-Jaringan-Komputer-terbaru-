import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { QuizQuestionData } from '../../data/presentationData';

interface QuizQuestionProps {
  questionData: QuizQuestionData;
  questionNumber: number;
  totalQuestions: number;
  selectedOption: string | null;
  onSelectOption: (option: 'A' | 'B' | 'C' | 'D') => void;
  onNextQuestion: () => void;
}

export function QuizQuestion({
  questionData,
  questionNumber,
  totalQuestions,
  selectedOption,
  onSelectOption,
  onNextQuestion,
}: QuizQuestionProps) {
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === questionData.correctAnswer;

  return (
    <div className="rounded-2xl bg-[#101A2B] border border-slate-800 p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between text-xs font-medium text-[#22D3EE] tabular-nums">
        <span>
          Pertanyaan {questionNumber} dari {totalQuestions}
        </span>
        <span className="text-[#94A3B8]">Tanpa batas waktu</span>
      </div>

      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F8FAFC] leading-snug">
        {questionData.question}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {questionData.options.map((opt) => {
          const isSelected = selectedOption === opt.label;
          const isOptionCorrect = opt.label === questionData.correctAnswer;

          let buttonStyle =
            'bg-[#162338]/70 border-slate-700/80 text-[#F8FAFC] hover:border-[#3B82F6] hover:bg-[#162338]';

          if (hasAnswered) {
            if (isOptionCorrect) {
              buttonStyle = 'bg-emerald-500/15 border-emerald-500 text-[#F8FAFC]';
            } else if (isSelected && !isOptionCorrect) {
              buttonStyle = 'bg-amber-500/15 border-amber-400 text-[#F8FAFC]';
            } else {
              buttonStyle = 'bg-[#080D19]/60 border-slate-800 text-[#94A3B8] opacity-65';
            }
          }

          return (
            <button
              key={opt.label}
              type="button"
              disabled={hasAnswered}
              onClick={() => onSelectOption(opt.label)}
              className={`text-left rounded-xl border p-4 transition-all flex items-start gap-3.5 ${buttonStyle} ${
                hasAnswered ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <span className="font-mono text-sm font-semibold text-[#22D3EE] shrink-0 mt-0.5">
                {opt.label}.
              </span>
              <span className="text-sm sm:text-base leading-snug flex-1">{opt.text}</span>
              {hasAnswered && isOptionCorrect && (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              {hasAnswered && isSelected && !isOptionCorrect && (
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {hasAnswered && (
        <div
          className={`rounded-xl border p-4 sm:p-5 space-y-4 ${
            isCorrect
              ? 'bg-emerald-500/10 border-emerald-500/40'
              : 'bg-amber-500/10 border-amber-400/40'
          }`}
        >
          <div className="flex items-start gap-3">
            {isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            )}
            <div className="space-y-1">
              <div
                className={`text-sm font-semibold ${
                  isCorrect ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                {isCorrect
                  ? 'Benar! Konsepnya sudah tepat.'
                  : `Belum tepat — jawaban yang benar adalah ${questionData.correctAnswer}.`}
              </div>
              <p className="text-sm text-[#F8FAFC]/90 leading-relaxed">
                {questionData.explanation}
              </p>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onNextQuestion}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors cursor-pointer"
            >
              <span>
                {questionNumber < totalQuestions
                  ? 'Lanjut ke Pertanyaan Berikutnya'
                  : 'Selesaikan Kuis'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
