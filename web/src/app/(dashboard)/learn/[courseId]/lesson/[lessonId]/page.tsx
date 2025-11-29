'use client';
import { useState, useEffect } from 'react'; // <--- Added useEffect
import { useAppStore } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';
import { useWindowSize } from 'react-use';
import { CheckCircle, ArrowRight, Trophy, ChevronRight, HelpCircle, XCircle, AlertCircle } from 'lucide-react';
import { useRouter, useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { clsx } from 'clsx';

const Confetti = dynamic(() => import('react-confetti'), { ssr: false });

export default function LessonPlayer() {
  const router = useRouter();
  const params = useParams();
  const { width, height } = useWindowSize();
  
  // 1. Get fetchCourseDetails from the store
  const { activeLessons, completeLesson, addXp, fetchCourseDetails } = useAppStore();
  
  const currentLessonId = params?.lessonId as string;
  const currentCourseId = params?.courseId as string;

  // 2. Fetch Data when the page loads
  useEffect(() => {
    if (currentCourseId && activeLessons.length === 0) {
      fetchCourseDetails(currentCourseId);
    }
  }, [currentCourseId]); // Runs once when courseId is available

  const lesson = activeLessons.find(l => l.id === currentLessonId);
  const nextLesson = activeLessons.find(l => l.id !== currentLessonId && !l.completed);

  // --- STATES ---
  const [mode, setMode] = useState<'study' | 'quiz' | 'completed'>('study');
  
  // Quiz Logic
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [mistakesMade, setMistakesMade] = useState(0);

  // 3. Loading State
  if (!lesson) {
    return (
      <div className="flex flex-col items-center justify-center h-screen space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="text-gray-500">Loading lesson content...</p>
      </div>
    );
  }

  // --- HANDLERS ---

  const handleStartQuiz = () => {
    setMode('quiz');
    setCurrentQuizIndex(0);
    setMistakesMade(0);
    resetQuestionState();
  };

  const resetQuestionState = () => {
    setSelectedOption(null);
    setFeedback('idle');
  };

  const checkAnswer = () => {
    if (selectedOption === null) return;

    // Safety check for quiz array
    const quizQuestions = lesson.quiz || [];
    const correctIndex = quizQuestions[currentQuizIndex]?.correctIndex;
    
    if (selectedOption === correctIndex) {
      setFeedback('correct');
    } else {
      setFeedback('wrong');
      setMistakesMade(prev => prev + 1);
    }
  };

  const handleContinue = () => {
    const quizQuestions = lesson.quiz || [];
    // If it was the last question
    if (currentQuizIndex === quizQuestions.length - 1) {
      finishQuiz();
    } else {
      setCurrentQuizIndex(prev => prev + 1);
      resetQuestionState();
    }
  };

  const finishQuiz = () => {
    if (mistakesMade === 0) {
      // Perfect Score
      completeLesson(lesson.id);
      addXp(lesson.xpReward);
      setMode('completed');
    } else {
      // Failed
      setFeedback('wrong'); 
    }
  };

  const handleRetry = () => {
    setCurrentQuizIndex(0);
    setMistakesMade(0);
    resetQuestionState();
  };

  return (
    <div className="max-w-3xl mx-auto pb-20 px-4">
      {/* 1. SUCCESS CONFETTI (PERFECT SCORE) */}
      {mode === 'completed' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
          <Confetti width={width} height={height} recycle={false} numberOfPieces={800} />
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-8 rounded-3xl text-center max-w-md w-full shadow-2xl border-4 border-yellow-400"
          >
            <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-3xl font-black text-gray-900 mb-2">TOPIC MASTERED!</h2>
            <p className="text-gray-600 mb-6">Perfect Score! You earned <span className="font-bold text-blue-600">+{lesson.xpReward} XP</span></p>
            <button 
              onClick={() => nextLesson ? router.push(`/learn/${currentCourseId}/lesson/${nextLesson.id}`) : router.push('/')}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg shadow-lg transition"
            >
              {nextLesson ? 'Next Topic' : 'Finish Course'}
            </button>
          </motion.div>
        </div>
      )}

      {/* HEADER */}
      <header className="mb-6 pt-4">
        <div className="flex items-center gap-2 text-sm font-medium text-gray-500 mb-2">
          <span onClick={() => router.push('/')} className="cursor-pointer hover:text-blue-600">Home</span>
          <ChevronRight size={14} />
          <span>{lesson.title}</span>
        </div>
        <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">{lesson.title}</h1>
            <span className={clsx("px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide", 
                mode === 'study' ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"
            )}>
                {mode === 'study' ? 'Learn' : 'Quiz'}
            </span>
        </div>
      </header>

      {/* MAIN CARD */}
      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 min-h-[500px] flex flex-col overflow-hidden relative">
        
        {/* --- STUDY MODE --- */}
        {mode === 'study' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col">
                <div className="p-8 flex-1 prose prose-lg prose-blue max-w-none">
                    {/* Safe markdown rendering */}
                    {lesson.content ? lesson.content.split('\n').map((line, i) => {
                        if (line.startsWith('###')) return <h3 key={i} className="text-xl font-bold text-gray-800 mt-6 mb-3">{line.replace('###', '')}</h3>;
                        if (line.startsWith('**')) return <p key={i} className="font-bold text-gray-700 my-2">{line.replace(/\*\*/g, '')}</p>;
                        if (line.startsWith('```')) return null;
                        if (line.includes('class ') || line.includes('System.out') || line.includes('int ') || line.includes('String ')) 
                            return <div key={i} className="bg-[#1e1e1e] text-[#d4d4d4] font-mono text-sm p-4 rounded-xl my-3 shadow-inner border border-gray-800 leading-relaxed">{line}</div>;
                        return <p key={i} className="text-gray-600 leading-relaxed mb-2">{line}</p>;
                    }) : <p>No content available.</p>}
                </div>
                <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end">
                    <button 
                        onClick={handleStartQuiz}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold transition shadow-lg shadow-blue-200"
                    >
                        <HelpCircle size={20} /> Take Assessment
                    </button>
                </div>
            </motion.div>
        )}

        {/* --- QUIZ MODE --- */}
        {mode === 'quiz' && (
            <div className="flex-1 flex flex-col p-8">
                
                {/* 1. FAILED SUMMARY SCREEN */}
                {currentQuizIndex === (lesson.quiz?.length || 0) - 1 && mistakesMade > 0 && feedback === 'wrong' ? (
                   <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <motion.div 
                          initial={{ scale: 0 }} animate={{ scale: 1 }}
                          className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6"
                        >
                            <XCircle className="w-12 h-12 text-red-500" />
                        </motion.div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Lesson Failed</h2>
                        <p className="text-gray-500 mb-8">You made {mistakesMade} mistakes. You need a perfect score to pass.</p>
                        <button onClick={handleRetry} className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold">Try Again</button>
                   </div> 
                ) : (
                <>
                    {/* 2. PROGRESS BAR */}
                    <div className="w-full bg-gray-100 h-2 rounded-full mb-8">
                        <div 
                            className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${((currentQuizIndex + 1) / (lesson.quiz?.length || 1)) * 100}%` }}
                        />
                    </div>

                    {/* 3. QUESTION PROMPT */}
                    <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">
                            {lesson.quiz?.[currentQuizIndex]?.prompt}
                        </h3>
                        
                        <div className="space-y-3">
                            {lesson.quiz?.[currentQuizIndex]?.options.map((opt, idx) => {
                                // Dynamic Styles
                                const isSelected = selectedOption === idx;
                                const isCorrect = idx === lesson.quiz?.[currentQuizIndex].correctIndex;
                                
                                let buttonStyle = "border-gray-100 hover:border-gray-300 hover:bg-gray-50"; 
                                
                                if (isSelected && feedback === 'idle') {
                                    buttonStyle = "border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500";
                                }
                                if (feedback === 'correct' && isCorrect) {
                                    buttonStyle = "border-green-500 bg-green-100 text-green-800 ring-1 ring-green-500";
                                }
                                if (feedback === 'wrong' && isSelected) {
                                    buttonStyle = "border-red-500 bg-red-50 text-red-800 ring-1 ring-red-500";
                                }

                                return (
                                    <motion.button
                                        key={idx}
                                        onClick={() => feedback === 'idle' && setSelectedOption(idx)}
                                        disabled={feedback !== 'idle'}
                                        animate={feedback === 'wrong' && isSelected ? { x: [-10, 10, -10, 10, 0] } : {}}
                                        transition={{ duration: 0.4 }}
                                        className={clsx("w-full text-left p-4 rounded-xl border-2 transition-all font-medium text-lg", buttonStyle)}
                                    >
                                        <div className="flex justify-between items-center">
                                            {opt}
                                            {feedback === 'correct' && isCorrect && <CheckCircle size={20} className="text-green-600" />}
                                            {feedback === 'wrong' && isSelected && <XCircle size={20} className="text-red-600" />}
                                        </div>
                                    </motion.button>
                                );
                            })}
                        </div>
                    </div>

                    {/* 4. FEEDBACK FOOTER */}
                    <div className="mt-8 pt-6 border-t border-gray-50 min-h-[100px]">
                        <AnimatePresence mode="wait">
                            {feedback === 'idle' && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-end">
                                    <button 
                                        onClick={checkAnswer}
                                        disabled={selectedOption === null}
                                        className="bg-gray-900 disabled:opacity-20 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:scale-105 transition-transform"
                                    >
                                        Check Answer
                                    </button>
                                </motion.div>
                            )}

                            {feedback === 'correct' && (
                                <motion.div 
                                    initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                                    className="bg-green-50 p-4 rounded-2xl flex items-center justify-between border border-green-100"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                            <CheckCircle className="text-green-600" fill="currentColor" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-green-800">Correct!</p>
                                            <p className="text-sm text-green-600">Great job, keep going.</p>
                                        </div>
                                    </div>
                                    <button onClick={handleContinue} className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700">
                                        Continue
                                    </button>
                                </motion.div>
                            )}

                            {feedback === 'wrong' && (
                                <motion.div 
                                    initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                                    className="bg-red-50 p-4 rounded-2xl flex items-center justify-between border border-red-100"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                                            <AlertCircle className="text-red-600" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-red-800">Incorrect</p>
                                            <p className="text-sm text-red-600">Review the correct answer above.</p>
                                        </div>
                                    </div>
                                    <button onClick={handleContinue} className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700">
                                        Got it
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </>
                )}
            </div>
        )}

      </div>
    </div>
  );
}