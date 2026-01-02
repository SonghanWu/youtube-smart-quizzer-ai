
import React, { useState } from 'react';
import { AppState, Quiz, UserAnswer } from './types';
import { generateQuizFromContent } from './services/geminiService';
import Header from './components/Header';
import ExtensionGuide from './components/ExtensionGuide';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [videoUrl, setVideoUrl] = useState('');
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const handleStartQuiz = async () => {
    if (!videoUrl || !videoUrl.includes('youtube.com')) {
      setErrorMessage('Please enter a valid YouTube URL');
      return;
    }
    
    setAppState(AppState.LOADING);
    setErrorMessage('');
    
    try {
      const generatedQuiz = await generateQuizFromContent(videoUrl);
      setQuiz(generatedQuiz);
      setAppState(AppState.QUIZ);
      setUserAnswers([]);
      setCurrentQuestionIndex(0);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Generation failed. AI difficulty accessing video, ensure it is public.');
      setAppState(AppState.ERROR);
    }
  };

  const handleAnswerSelect = (optionIndex: number) => {
    if (!quiz || userAnswers.length > currentQuestionIndex) return;
    
    const currentQuestion = quiz.questions[currentQuestionIndex];
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedIndex: optionIndex,
      isCorrect: optionIndex === currentQuestion.correctAnswerIndex
    };

    const newUserAnswers = [...userAnswers, newAnswer];
    setUserAnswers(newUserAnswers);
  };

  const handleNextQuestion = () => {
    if (!quiz) return;
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setAppState(AppState.RESULT);
    }
  };

  const resetApp = () => {
    setAppState(AppState.IDLE);
    setVideoUrl('');
    setQuiz(null);
    setUserAnswers([]);
    setCurrentQuestionIndex(0);
  };

  const currentScore = userAnswers.filter(a => a.isCorrect).length;
  const isAnswered = quiz && userAnswers.length > currentQuestionIndex;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      {/* Top Professional Banner */}
      <div className="bg-blue-600 py-2.5 text-center shadow-md z-10">
        <p className="text-[10px] sm:text-xs text-white font-bold uppercase tracking-widest flex items-center justify-center space-x-2">
          <span className="w-2 h-2 bg-blue-300 rounded-full animate-pulse"></span>
          <span>Web Experience Portal — Advanced Video Insight Generation</span>
        </p>
      </div>

      <main className="flex-1 max-w-4xl mx-auto w-full p-6">
        {/* Intro / Idle State */}
        {appState === AppState.IDLE && (
          <div className="flex flex-col items-center justify-center space-y-10 mt-8 text-center animate-fade-in">
            <div className="space-y-6 max-w-2xl">
              <h2 className="text-4xl font-black text-gray-900 sm:text-5xl tracking-tight">
                Learn Smarter from <span className="text-red-600">YouTube</span>
              </h2>
              <p className="text-xl text-gray-600 font-medium">
                Transform any video into a personalized quiz in seconds.
              </p>
              
              <div className="bg-white p-8 rounded-[2.5rem] border border-blue-50 shadow-xl shadow-blue-900/5 text-left transition-transform hover:scale-[1.01]">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-50 p-3 rounded-2xl text-blue-600">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg mb-2">Our Technology</h4>
                    <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                      While a browser extension retrieves data directly from your active tab, this <strong>Web Preview</strong> utilizes Google’s high-performance search intelligence to access and analyze public video metadata. You receive the exact same high-fidelity AI processing and quiz accuracy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full max-w-lg space-y-6">
              <div className="relative group">
                 <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="Paste YouTube video URL here..."
                  className="w-full px-8 py-6 border-2 border-gray-100 rounded-[2rem] focus:ring-4 focus:ring-red-50 focus:border-red-500 outline-none transition-all shadow-lg group-hover:border-gray-200 text-lg"
                />
                <div className="absolute right-8 top-1/2 -translate-y-1/2 text-red-600">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                  </svg>
                </div>
              </div>
              <button
                onClick={handleStartQuiz}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-xl py-6 px-8 rounded-[2rem] transition-all shadow-2xl shadow-red-200 flex items-center justify-center space-x-3 active:scale-[0.98]"
              >
                <span>Generate Quiz</span>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
              {errorMessage && <p className="text-red-500 text-sm font-bold bg-red-50 py-3 px-4 rounded-2xl animate-shake">{errorMessage}</p>}
            </div>

            <button 
              onClick={() => setIsGuideOpen(true)}
              className="text-gray-400 hover:text-blue-600 text-sm font-bold flex items-center space-x-2 transition-colors uppercase tracking-widest"
            >
              <span>View Technical Roadmap</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}

        {/* Loading State */}
        {appState === AppState.LOADING && (
          <div className="flex flex-col items-center justify-center mt-24 space-y-8 animate-fade-in">
            <div className="relative w-40 h-40">
              <div className="absolute inset-0 border-[12px] border-red-50 rounded-full"></div>
              <div className="absolute inset-0 border-[12px] border-red-600 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center font-black text-red-600 text-2xl tracking-tighter">GEMINI</div>
            </div>
            <div className="text-center space-y-3">
              <h3 className="text-3xl font-black text-gray-900">Analyzing video content...</h3>
              <p className="text-lg text-gray-500 max-w-xs mx-auto">Extracting key insights and preparing your questions.</p>
            </div>
          </div>
        )}

        {/* Quiz State */}
        {appState === AppState.QUIZ && quiz && (
          <div className="max-w-2xl mx-auto space-y-8 mt-4 animate-fade-in pb-20">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold text-gray-900 line-clamp-1">{quiz.title}</h3>
                <p className="text-sm text-gray-500 font-bold uppercase tracking-widest">Question {currentQuestionIndex + 1} / {quiz.questions.length}</p>
              </div>
              <div className="bg-white px-5 py-3 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Score</span>
                <span className="text-3xl font-black text-red-600 leading-none">{currentScore}</span>
              </div>
            </div>

            <div className="w-full bg-gray-200 h-2.5 rounded-full overflow-hidden shadow-inner">
              <div 
                className="bg-red-600 h-full transition-all duration-1000 ease-out" 
                style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
              ></div>
            </div>

            <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-50 overflow-hidden">
              <div className="p-10 sm:p-12">
                <h4 className="text-2xl sm:text-3xl font-black text-gray-900 mb-12 leading-tight">
                  {quiz.questions[currentQuestionIndex].question}
                </h4>
                
                <div className="space-y-4">
                  {quiz.questions[currentQuestionIndex].options.map((option, idx) => {
                    const isCorrect = idx === quiz.questions[currentQuestionIndex].correctAnswerIndex;
                    const isSelected = userAnswers[currentQuestionIndex]?.selectedIndex === idx;
                    
                    let buttonClass = "w-full text-left p-6 rounded-3xl border-2 transition-all flex items-center justify-between group text-lg font-medium ";
                    if (!isAnswered) {
                      buttonClass += "border-gray-50 hover:border-red-600 hover:bg-red-50 text-gray-700 hover:shadow-xl";
                    } else if (isCorrect) {
                      buttonClass += "border-green-500 bg-green-50 text-green-900 font-black scale-[1.03] z-10 shadow-lg";
                    } else if (isSelected && !isCorrect) {
                      buttonClass += "border-red-500 bg-red-50 text-red-900 font-black";
                    } else {
                      buttonClass += "border-gray-50 opacity-30 text-gray-400";
                    }

                    return (
                      <button
                        key={idx}
                        disabled={!!isAnswered}
                        onClick={() => handleAnswerSelect(idx)}
                        className={buttonClass}
                      >
                        <span className="flex-1 pr-4">{option}</span>
                        {isAnswered && (
                          <div className="shrink-0">
                            {isCorrect ? (
                              <div className="bg-green-500 text-white p-1 rounded-full">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                            ) : isSelected ? (
                              <div className="bg-red-500 text-white p-1 rounded-full">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </div>
                            ) : null}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
                
                {isAnswered && (
                  <div className="mt-12 space-y-8 animate-slide-up">
                    <div className="p-8 bg-gray-50 rounded-[2rem] border border-gray-100 shadow-inner">
                      <div className="flex items-center space-x-3 mb-3 text-gray-400">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                        <span className="text-xs font-black uppercase tracking-[0.2em]">Context & Insight</span>
                      </div>
                      <p className="text-gray-800 leading-relaxed text-lg font-medium">{quiz.questions[currentQuestionIndex].explanation}</p>
                    </div>

                    <button
                      onClick={handleNextQuestion}
                      className="w-full bg-gray-900 hover:bg-black text-white font-black py-6 px-8 rounded-3xl transition-all shadow-2xl flex items-center justify-center space-x-3 active:scale-[0.98]"
                    >
                      <span>{currentQuestionIndex < quiz.questions.length - 1 ? 'Next Question' : 'View Results'}</span>
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Result State */}
        {appState === AppState.RESULT && quiz && (
          <div className="max-w-xl mx-auto mt-12 text-center animate-bounce-in">
            <div className="bg-white rounded-[3rem] shadow-2xl p-12 border border-gray-100 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-red-600 via-red-500 to-red-600"></div>
              
              <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner">
                <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              
              <h3 className="text-4xl font-black text-gray-900 mb-2">Performance Summary</h3>
              <p className="text-gray-500 mb-12 italic text-lg line-clamp-2">"{quiz.title}"</p>
              
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 shadow-inner">
                  <div className="text-6xl font-black text-red-600 mb-2 leading-none">{currentScore}</div>
                  <div className="text-xs font-black text-gray-400 uppercase tracking-widest">Correct</div>
                </div>
                <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 shadow-inner">
                  <div className="text-6xl font-black text-gray-800 mb-2 leading-none">{Math.round((currentScore/quiz.questions.length)*100)}%</div>
                  <div className="text-xs font-black text-gray-400 uppercase tracking-widest">Accuracy</div>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleStartQuiz}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-6 px-8 rounded-3xl transition-all shadow-xl shadow-red-100 active:scale-[0.98] flex items-center justify-center space-x-3 text-lg"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span>Practice Again (New Questions)</span>
                </button>
                <button
                  onClick={resetApp}
                  className="w-full bg-white hover:bg-gray-50 text-gray-600 font-black py-5 px-8 rounded-3xl border-2 border-gray-100 transition-all text-lg"
                >
                  Analyze New Video
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {appState === AppState.ERROR && (
          <div className="flex flex-col items-center justify-center mt-24 space-y-8 animate-fade-in">
            <div className="w-28 h-28 bg-red-50 text-red-600 rounded-full flex items-center justify-center shadow-inner">
              <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="text-center max-w-sm">
              <h3 className="text-3xl font-black text-gray-900 mb-4">Process Interrupted</h3>
              <p className="text-lg text-gray-500 mb-10 leading-relaxed">{errorMessage}</p>
              <button
                onClick={resetApp}
                className="bg-gray-900 hover:bg-black text-white font-black py-4 px-12 rounded-2xl transition-all shadow-xl active:scale-[0.98]"
              >
                Return to Home
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="py-16 bg-gray-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <p className="text-gray-400 text-xs font-black uppercase tracking-[0.3em]">
            Enterprise-Grade AI Learning Experience
          </p>
          <div className="flex justify-center items-center space-x-6">
             <button onClick={() => setIsGuideOpen(true)} className="text-[10px] text-gray-300 font-bold hover:text-blue-500 uppercase tracking-widest transition-colors">Developer Specs</button>
             <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
             <span className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">v1.0.4 Release</span>
          </div>
        </div>
      </footer>

      <ExtensionGuide isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
};

export default App;
