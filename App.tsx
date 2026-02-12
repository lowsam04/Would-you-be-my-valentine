
import React, { useState } from 'react';
import { Scene } from './types';
import { QUESTIONS, RESULTS, THEME } from './constants';
import { HeartIcon, FlowerIcon, MiffyImage } from './components/MiffyIcons';
import miffyCycle from './asset/miffy_cycle.png';
import miffyStand from './asset/miffy_stand.png';
import miffyMotor from './asset/miffy_motor.png';
import bgmMusic from './asset/mp3/bgm.mp3';

// Volume Icon Components
const VolumeIcon: React.FC<{ className?: string, muted?: boolean }> = ({ className, muted }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    {muted ? (
      <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
    ) : (
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    )}
  </svg>
);

const App: React.FC = () => {
  const [scene, setScene] = useState<Scene>(Scene.ENVELOPE);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    // Initialize audio
    const audio = new Audio(bgmMusic);
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    // Attempt to play on mount
    const playAudio = async () => {
      try {
        await audio.play();
        setIsMuted(false);
      } catch (e) {
        console.log("Autoplay blocked, waiting for interaction");
        setIsMuted(true);
      }
    };
    playAudio();

    // Global listener to unlock audio on ANY interaction
    const handleInteraction = () => {
      if (audio.paused) {
        audio.play().then(() => {
          setIsMuted(false);
        }).catch(console.error);
      }
      // Remove listeners once audio starts or user interacts
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };

    document.addEventListener('click', handleInteraction);
    document.addEventListener('touchstart', handleInteraction);

    return () => {
      audio.pause();
      audio.src = '';
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(console.error);
        audioRef.current.muted = false;
        setIsMuted(false);
      } else {
        audioRef.current.muted = true;
        setIsMuted(true); 
      }
    }
  };

  const handleOpenEnvelope = () => {
    // 强制尝试播放音乐（手机端需要用户交互触发）
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsMuted(false);
      }).catch((error) => {
        console.log("Audio play failed:", error);
        setIsMuted(true);
      });
    }
    
    setScene(Scene.TRANSITION);
    setTimeout(() => {
      setScene(Scene.QUIZ);
    }, 3000);
  };

  const handleAnswer = (optionIndex: number) => {
    if (isAnimating) return;

    if (optionIndex === QUESTIONS[currentQuestionIndex].correct) {
      setScore(prev => prev + 1);
    }

    setIsAnimating(true);
    
    setTimeout(() => {
      if (currentQuestionIndex < QUESTIONS.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsAnimating(false);
      } else {
        setScene(Scene.RESULT);
        setIsAnimating(false);
      }
    }, 500);
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentQuestionIndex(0);
    setScene(Scene.ENVELOPE);
  };

  const getResult = () => {
    return RESULTS.find(r => score >= r.score) || RESULTS[RESULTS.length - 1];
  };

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden miffy-bg-pattern">
      {/* Background Music Toggle */}
      <button 
        onClick={toggleMute}
        className="fixed top-6 right-6 z-50 p-3 bg-white rounded-full miffy-shadow border-2 border-[#FFB7C5] text-[#E65A1E] hover:scale-110 transition-transform cursor-pointer"
      >
        <VolumeIcon className="w-6 h-6" muted={isMuted} />
      </button>

      {/* Background Decor */}
      
      

      {/* Scene 1: Envelope */}
      {scene === Scene.ENVELOPE && (
        <div className="flex flex-col items-center animate__animated animate__fadeIn">
          <div 
            onClick={handleOpenEnvelope}
            className="group cursor-pointer relative w-80 h-56 bg-white border-4 border-[#FFB7C5] miffy-shadow rounded-xl flex flex-col items-center justify-center hover:scale-105 transition-all duration-500 ease-out"
          >
            <div className="absolute top-0 w-full h-full bg-[#FFF0F3] rounded-xl overflow-hidden pointer-events-none">
                <div className="absolute top-0 w-full h-1/2 bg-white border-b-2 border-[#FFB7C5]" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}></div>
            </div>
            
            <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-full border-4 border-[#FFB7C5] flex items-center justify-center shadow-inner group-hover:bg-[#FFF5F7] transition-colors">
                    <HeartIcon className="w-10 h-10 text-[#E65A1E] animate__animated animate__heartBeat animate__infinite" />
                </div>
            </div>

            <div className="absolute -bottom-16 text-center w-full">
              <p className="text-[#004B9B] font-bold text-xl uppercase tracking-[0.2em] animate-pulse">You've Got A Mail</p>
            </div>
          </div>
        </div>
      )}

      {/* Scene 2: Transition */}
      {scene === Scene.TRANSITION && (
        <div className="fixed inset-0 bg-[#FFF5F7] flex items-center justify-center z-50 animate__animated animate__fadeIn">
           <div className="flex flex-col items-center text-center p-8">
             <div className="animate__animated animate__zoomInDown">
                <MiffyImage className="w-96 h-96 object-contain drop-shadow-2xl" />
             </div>
             <h1 className="text-[#E65A1E] text-5xl mt-12 font-black tracking-tighter animate__animated animate__bounceInUp">
               SURPRISE!
             </h1>
             <p className="text-[#004B9B] mt-4 font-bold text-lg animate__animated animate__fadeIn animate__delay-1s uppercase">Miffy正在为你准备测试题...</p>
           </div>
        </div>
      )}

      {/* Scene 3: Quiz */}
      {scene === Scene.QUIZ && (
        <div className="w-full max-w-md px-6 flex flex-col items-center animate__animated animate__fadeIn">
          <div className="absolute top-3 w-full flex justify-center items-center gap-8">
              <HeartIcon className="w-16 h-16 animate-bounce text-[#E65A1E]" />
              <MiffyImage src={miffyStand} className="w-36 h-36 object-contain" />
              <HeartIcon className="w-16 h-16 animate-bounce text-[#E65A1E]" />
          </div>
          <MiffyImage src={miffyMotor} className="absolute bottom-2 left-0 w-36 h-36 animate-slide-right opacity-100 object-contain" />

          <div className="mb-6 flex flex-col items-center w-full">
             <div className="w-full bg-white h-3 rounded-full border-2 border-[#2D1A10] overflow-hidden">
               <div 
                className="h-full bg-[#E65A1E] transition-all duration-500" 
                style={{ width: `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%` }}
               />
             </div>
             <p className="text-[#004B9B] mt-2 text-sm font-bold uppercase tracking-wider">进度: {currentQuestionIndex + 1} / {QUESTIONS.length}</p>
          </div>

          <div className={`w-full bg-white rounded-3xl p-8 miffy-card miffy-shadow transition-all duration-300 ${isAnimating ? 'animate__animated animate__fadeOutLeft' : 'animate__animated animate__fadeInRight'}`}>
            {QUESTIONS[currentQuestionIndex].image && (
              <div className="mb-6 flex justify-center">
                <img 
                  src={QUESTIONS[currentQuestionIndex].image} 
                  alt="Question" 
                  className="w-full max-w-[200px] rounded-xl object-cover"
                />
              </div>
            )}
            <h2 className="text-xl font-black text-[#2D1A10] mb-8 text-center leading-tight">
              {QUESTIONS[currentQuestionIndex].q}
            </h2>
            <div className="space-y-4">
              {QUESTIONS[currentQuestionIndex].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className="w-full py-4 px-6 rounded-2xl border-2 border-[#FFF5F7] hover:border-[#E65A1E] hover:bg-[#FFF5F7] text-left transition-all duration-200 text-[#2D1A10] font-bold active:scale-95 flex items-center justify-between group"
                >
                  <span>{opt}</span>
                  <HeartIcon className="w-5 h-5 text-pink-50 group-hover:text-[#E65A1E] transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Scene 4: Result */}
      {scene === Scene.RESULT && (
        <div className="w-full max-w-md px-6 flex flex-col items-center animate__animated animate__fadeInUp">
          <div className="bg-white rounded-3xl p-10 miffy-card miffy-shadow w-full flex flex-col items-center text-center">
            <div className="relative mb-6">
              <div className="w-48 h-48 rounded-full border-4 border-[#E65A1E] overflow-hidden bg-white flex items-center justify-center p-2 shadow-lg">
                 <MiffyImage src={getResult().image} className="w-full h-full object-contain" />
              </div>
              <span className="absolute -bottom-2 -right-2 text-5xl animate-bounce">
                {score === 5 ? '😍' : score >= 1 ? '🤨' : '😡'}
              </span>
            </div>
            
            <h1 className="text-3xl font-black text-[#004B9B] mb-2">{getResult().title}</h1>
            <p className="text-[#2D1A10] font-bold text-lg mb-8 leading-relaxed">
              {getResult().description}
            </p>

            <div className="p-4 bg-orange-50 rounded-xl mb-8 w-full border-2 border-[#E65A1E]">
              <span className="text-[#E65A1E] font-black text-xl tracking-wider uppercase">默契程度: {score * 20}%</span>
            </div>

            <button
              onClick={restartQuiz}
              className="w-full py-5 rounded-2xl bg-[#E65A1E] text-white font-black text-xl hover:bg-[#004B9B] transition-all shadow-lg active:translate-y-1 transform uppercase tracking-widest"
            >
              再玩一次 ♡
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
