'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { MOCK_EXAM } from '@/lib/mockData';
import { Timer, AlertTriangle, CheckCircle, XCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import { clsx } from 'clsx';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';

export default function ExamPage() {
  const router = useRouter();
  const params = useParams();
  const { width, height } = useWindowSize();

  // Exam State
  const [started, setStarted] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(MOCK_EXAM.durationMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // Timer Logic
  useEffect(() => {
    if (!started || submitted || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [started, submitted, timeLeft]);

  // Format Time (MM:SS)
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSelect = (optionIndex: number) => {
    if (submitted) return;
    setAnswers({ ...answers, [MOCK_EXAM.questions[currentQIndex].id]: optionIndex });
  };

  const handleSubmit = () => {
    let correctCount = 0;
    MOCK_EXAM.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correctCount++;
    });
    setScore(correctCount);
    setSubmitted(true);
  };

  // 1. INTRO SCREEN
  if (!started) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-8 bg-white rounded-3xl shadow-lg border border-gray-100 text-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-10 h-10 text-red-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{MOCK_EXAM.title}</h1>
        <p className="text-gray-500 mb-8">
          You are about to start a timed exam. You have <span className="font-bold text-gray-900">{MOCK_EXAM.durationMinutes} minutes</span> to answer {MOCK_EXAM.questions.length} questions.
          <br />Once you start, the timer cannot be paused.
        </p>
        <button 
          onClick={() => setStarted(true)}
          className="w-full py-4 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-red-200 transition"
        >
          Start Exam
        </button>
      </div>
    );
  }

  // 2. RESULTS SCREEN
  if (submitted) {
    const passed = score >= 2; // Simple pass threshold
    return (
      <div className="max-w-2xl mx-auto mt-10 p-8 bg-white rounded-3xl shadow-lg border border-gray-100 text-center">
        {passed && <Confetti width={width} height={height} recycle={false} />}
        
        <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${passed ? 'bg-green-100' : 'bg-red-100'}`}>
          {passed ? <CheckCircle className="w-12 h-12 text-green-600" /> : <XCircle className="w-12 h-12 text-red-600" />}
        </div>
        
        <h2 className="text-3xl font-bold text-gray-900 mb-2">{passed ? 'Certified!' : 'Attempt Failed'}</h2>
        <p className="text-gray-500 mb-8 text-lg">
          You scored <span className="font-bold text-gray-900">{Math.round((score / MOCK_EXAM.questions.length) * 100)}%</span>
        </p>

        <div className="bg-gray-50 rounded-xl p-6 mb-8 text-left space-y-4">
            <h3 className="font-bold text-gray-700">Review:</h3>
            {MOCK_EXAM.questions.map((q, idx) => {
                const isCorrect = answers[q.id] === q.correctIndex;
                return (
                    <div key={q.id} className="flex items-start gap-3">
                        {isCorrect ? <CheckCircle size={20} className="text-green-500 mt-1"/> : <XCircle size={20} className="text-red-500 mt-1"/>}
                        <div>
                            <p className="font-medium text-gray-900">{q.prompt}</p>
                            <p className="text-sm text-gray-500">Correct: {q.options[q.correctIndex]}</p>
                        </div>
                    </div>
                )
            })}
        </div>

        <button 
          onClick={() => router.push('/courses')}
          className="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition"
        >
          Return to Courses
        </button>
      </div>
    );
  }

  // 3. ACTIVE EXAM SCREEN
  const question = MOCK_EXAM.questions[currentQIndex];
  const progress = ((currentQIndex + 1) / MOCK_EXAM.questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header: Timer & Progress */}
      <div className="flex items-center justify-between mb-8 bg-white p-4 rounded-2xl shadow-sm border border-gray-100 sticky top-4 z-10">
        <div className="flex items-center gap-4 flex-1">
            <span className="text-sm font-bold text-gray-400">Question {currentQIndex + 1}/{MOCK_EXAM.questions.length}</span>
            <div className="h-2 w-32 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
        <div className={clsx("flex items-center gap-2 font-mono font-bold text-xl px-4 py-1 rounded-lg", timeLeft < 60 ? "bg-red-50 text-red-600" : "bg-gray-100 text-gray-700")}>
          <Timer size={20} />
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-200 min-h-[400px]">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 leading-snug">{question.prompt}</h2>

        <div className="space-y-4">
          {question.options.map((option, idx) => {
            const isSelected = answers[question.id] === idx;
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className={clsx(
                  "w-full text-left p-5 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group",
                  isSelected 
                    ? "border-blue-600 bg-blue-50 text-blue-900 shadow-md" 
                    : "border-gray-100 hover:border-blue-200 hover:bg-gray-50 text-gray-700"
                )}
              >
                <span className="font-medium text-lg">{option}</span>
                <div className={clsx("w-5 h-5 rounded-full border-2 flex items-center justify-center", isSelected ? "border-blue-600" : "border-gray-300")}>
                    {isSelected && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() => setCurrentQIndex(Math.max(0, currentQIndex - 1))}
          disabled={currentQIndex === 0}
          className="px-6 py-3 text-gray-500 font-bold hover:text-gray-900 disabled:opacity-30 disabled:hover:text-gray-500 flex items-center gap-2"
        >
          <ChevronLeft size={20} /> Previous
        </button>

        {currentQIndex === MOCK_EXAM.questions.length - 1 ? (
            <button
                onClick={handleSubmit}
                className="px-8 py-3 bg-green-600 text-white rounded-xl font-bold shadow-lg shadow-green-200 hover:bg-green-700 hover:-translate-y-1 transition transform"
            >
                Submit Exam
            </button>
        ) : (
            <button
                onClick={() => setCurrentQIndex(Math.min(MOCK_EXAM.questions.length - 1, currentQIndex + 1))}
                className="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold shadow-lg hover:bg-black hover:-translate-y-1 transition transform flex items-center gap-2"
            >
                Next Question <ChevronRight size={20} />
            </button>
        )}
      </div>
    </div>
  );
}