import React, { useState } from 'react';
import { LessonContent } from '../types';

interface ActiveLessonProps {
  lesson: LessonContent;
  onComplete: () => void;
  onBack: () => void;
}

export const ActiveLesson: React.FC<ActiveLessonProps> = ({ lesson, onComplete, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);

  // Steps: 0 = Intro, 1...N = Sections, N+1 = Vocab, N+2 = Quiz
  const totalSteps = 1 + lesson.sections.length + 1 + 1;

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };

  const renderContent = () => {
    // Introduction
    if (currentStep === 0) {
      return (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-lg">
            <h2 className="text-2xl font-bold text-emerald-900 mb-2">{lesson.title}</h2>
            <p className="text-emerald-800 leading-relaxed">{lesson.introduction}</p>
          </div>
          <div className="flex justify-center mt-8">
             <div className="text-9xl opacity-10">学</div>
          </div>
        </div>
      );
    }

    // Dynamic Sections
    if (currentStep > 0 && currentStep <= lesson.sections.length) {
      const section = lesson.sections[currentStep - 1];
      return (
        <div className="space-y-6 animate-fade-in">
          <h3 className="text-xl font-bold text-stone-800 border-b pb-2">{section.heading}</h3>
          <div className="prose prose-stone max-w-none text-stone-600">
             <p>{section.content}</p>
          </div>
          {section.exampleSentence && (
             <div className="bg-stone-50 rounded-xl p-6 mt-6 border border-stone-100">
                <h4 className="text-xs uppercase tracking-wider text-stone-400 font-bold mb-3">Example</h4>
                <div className="space-y-2">
                   <p className="jp-font text-2xl text-stone-800">{section.exampleSentence.japanese}</p>
                   <p className="text-emerald-600 font-medium">{section.exampleSentence.romaji}</p>
                   <p className="text-stone-500 italic">"{section.exampleSentence.english}"</p>
                </div>
             </div>
          )}
        </div>
      );
    }

    // Vocabulary
    if (currentStep === lesson.sections.length + 1) {
      return (
        <div className="space-y-6 animate-fade-in">
           <h3 className="text-xl font-bold text-stone-800 mb-6">New Vocabulary</h3>
           <div className="grid gap-4 md:grid-cols-2">
              {lesson.vocabulary.map((vocab, idx) => (
                 <div key={idx} className="bg-white border border-stone-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                       <span className="jp-font text-3xl text-stone-900 font-medium">{vocab.word}</span>
                       <span className="text-sm bg-stone-100 text-stone-600 px-2 py-1 rounded">{vocab.reading}</span>
                    </div>
                    <p className="text-emerald-700 font-semibold mb-2">{vocab.meaning}</p>
                    <div className="bg-yellow-50 text-yellow-800 text-sm p-3 rounded-md">
                       <span className="font-bold">💡 Mnemonic:</span> {vocab.mnemonic}
                    </div>
                 </div>
              ))}
           </div>
        </div>
      );
    }

    // Quiz
    if (currentStep === totalSteps - 1) {
       return (
          <div className="space-y-8 animate-fade-in max-w-2xl mx-auto">
             <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-stone-800">Check your understanding</h3>
                <p className="text-stone-500 mt-2">Select the correct answer below</p>
             </div>
             
             <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200">
                <p className="text-lg font-medium text-stone-900 mb-6">{lesson.quiz.question}</p>
                
                <div className="space-y-3">
                   {lesson.quiz.options.map((option, idx) => (
                      <button
                         key={idx}
                         disabled={showQuizResult}
                         onClick={() => {
                            setSelectedQuizOption(idx);
                            setShowQuizResult(true);
                         }}
                         className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                            showQuizResult
                               ? option.isCorrect 
                                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900' 
                                  : selectedQuizOption === idx 
                                     ? 'border-red-400 bg-red-50 text-red-900' 
                                     : 'border-stone-100 opacity-50'
                               : 'border-stone-200 hover:border-emerald-400 hover:bg-emerald-50/30'
                         }`}
                      >
                         <div className="flex items-center">
                            <span className={`w-6 h-6 rounded-full flex items-center justify-center border mr-3 ${
                               showQuizResult && option.isCorrect ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-stone-300'
                            }`}>
                               {showQuizResult && option.isCorrect ? '✓' : String.fromCharCode(65 + idx)}
                            </span>
                            {option.text}
                         </div>
                      </button>
                   ))}
                </div>

                {showQuizResult && (
                   <div className="mt-6 pt-6 border-t border-stone-100">
                      <p className="text-stone-700">
                         <span className="font-bold">Explanation:</span> {lesson.quiz.explanation}
                      </p>
                   </div>
                )}
             </div>
          </div>
       );
    }
  };

  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <div className="flex flex-col h-full bg-stone-50 overflow-hidden relative">
      {/* Header */}
      <div className="bg-white border-b border-stone-200 px-6 py-4 flex items-center justify-between shrink-0 z-10">
        <button onClick={onBack} className="text-stone-500 hover:text-stone-800 flex items-center gap-1 text-sm font-medium">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          Exit Lesson
        </button>
        <div className="flex flex-col items-center">
           <span className="text-xs font-semibold text-stone-400 uppercase tracking-widest">Step {currentStep + 1} of {totalSteps}</span>
        </div>
        <div className="w-20"></div> {/* Spacer for center alignment */}
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-stone-200 w-full shrink-0">
         <div className="h-full bg-emerald-500 transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
         <div className="max-w-4xl mx-auto p-6 md:p-12 pb-32">
            {renderContent()}
         </div>
      </div>

      {/* Footer Navigation */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-6 flex justify-between items-center z-20">
         <button 
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`px-6 py-2.5 rounded-lg font-medium text-stone-600 transition-colors ${currentStep === 0 ? 'opacity-0 pointer-events-none' : 'hover:bg-stone-100'}`}
         >
            Back
         </button>
         
         <button
            onClick={handleNext}
            disabled={currentStep === totalSteps - 1 && !showQuizResult}
            className={`px-8 py-2.5 rounded-lg font-medium shadow-sm transition-all flex items-center gap-2 ${
               currentStep === totalSteps - 1 && !showQuizResult
                  ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                  : 'bg-stone-900 text-white hover:bg-stone-800 hover:shadow-md hover:-translate-y-0.5'
            }`}
         >
            {currentStep === totalSteps - 1 ? 'Finish Lesson' : 'Continue'}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
         </button>
      </div>
    </div>
  );
};
