import { useState, useEffect, useRef, useCallback } from 'react';
import { Music, VolumeX, Heart, MessageCircle, Sparkles } from 'lucide-react';
import './App.css';

// Story scenes data
interface Choice {
  text: string;
  nextScene: number;
  reaction?: string;
}

interface Scene {
  id: number;
  text: string;
  character: 'apologetic' | 'hopeful' | 'none';
  choices: Choice[];
  isEnding?: boolean;
}

const scenes: Scene[] = [
  {
    id: 0,
    text: "Hai... makasih udah mau buka ini. Gua tau ini ga gampang buat kalian, tapi gua beneran pengen ngomong sesuatu dari hati...",
    character: 'apologetic',
    choices: [
      { text: "Dengerin dulu aja...", nextScene: 1 },
      { text: "Udah ah, males dengerin...", nextScene: 2, reaction: "Gua ngerti ko... gapapa" }
    ]
  },
  {
    id: 1,
    text: "Tbh, pas lu ga respon lagi, feeling gue beneran gaenak. Dan gua yakin pasti ngejleb bat itu gua, kek enteng bat gitu jari gue, ga mikirin dampak di lu nya gimana.",
    character: 'apologetic',
    choices: [
      { text: "Iyalah, sakit tau!", nextScene: 3 },
      { text: "Emang lu sadar?", nextScene: 3 }
    ]
  },
  {
    id: 2,
    text: "Gua ngerti ko kalo kalian masih kesel... Tapi please, kasih gua kesempatan buat jelasin, cuma sebentar aja 🙏🏻",
    character: 'apologetic',
    choices: [
      { text: "Yaudah, cepetin...", nextScene: 1 },
      { text: "...", nextScene: 1 }
    ]
  },
  {
    id: 3,
    text: "Ngerti koo klo lu ampe nyes gitu. Ga sekali dua kali kan gue begini..... Maka dari itu, maaf beribu maaf yaa pihh.",
    character: 'apologetic',
    choices: [
      { text: "Lu sering banget gitu sih...", nextScene: 4 },
      { text: "Gua capek diperlakuin gitu terus", nextScene: 4 }
    ]
  },
  {
    id: 4,
    text: "Dari cara respon gue yg bikin lu bener² nyes bet. Sadar koo gua, harusnya bisa lebih mikirin lagi sebelum ngetik, tapi malah bikin makin parah.",
    character: 'apologetic',
    choices: [
      { text: "Harusnya dari dulu sadar...", nextScene: 5 },
      { text: "Gua perlu waktu", nextScene: 5 }
    ]
  },
  {
    id: 5,
    text: "Pasti gedeg bat kan kalian ama gua, mungkin perlu waktu ato bahkan keknya gabakal lupa sama apa yang gua ucapin, ora popoo, hak kalian sepenuhnya itu.",
    character: 'apologetic',
    choices: [
      { text: "Iya, gua masih kesel", nextScene: 6 },
      { text: "Gua butuh jarak dulu", nextScene: 6 }
    ]
  },
  {
    id: 6,
    text: "But 1 thing u guys should know is gue seneng bat and at ease just being around you guys...",
    character: 'hopeful',
    choices: [
      { text: "Pret bat keknya...", nextScene: 7 },
      { text: "Serius lu?", nextScene: 7 }
    ]
  },
  {
    id: 7,
    text: "Pret bat keknya kedengerannya di kalian, tpi ini beneran koo 😭 cuma emang gua sendiri yg bikin jadi berantakan.",
    character: 'apologetic',
    choices: [
      { text: "Gua juga seneng kok sama kalian", nextScene: 8 },
      { text: "...", nextScene: 8 }
    ]
  },
  {
    id: 8,
    text: "And hopefully someday, you guys bisa maafin gua (perlu waktu lama pun gapapa bet). Cuma itu aja koo pihh 🙏🏻",
    character: 'hopeful',
    choices: [
      { text: "Gua maafin lu", nextScene: 9 },
      { text: "Gua perlu waktu, tapi gua maafin", nextScene: 9 }
    ]
  },
  {
    id: 9,
    text: "Makasih banyak yaa... gua janji bakal berubah dan lebih mikirin perasaan kalian. Friendship kita berarti banget buat gua. 💙",
    character: 'hopeful',
    choices: [
      { text: "Semoga lu beneran berubah ya", nextScene: 10 },
      { text: "Jangan diulang lagi", nextScene: 10 }
    ]
  },
  {
    id: 10,
    text: "I promise! Gua bakal jadi temen yang lebih baik. Makasih udah kasih gua kesempatan. Love you guys! 💕",
    character: 'hopeful',
    choices: [
      { text: "pretttttt", nextScene: 11 },
      { text: "Yaudah, lanjut main lagi yuk!", nextScene: 11 }
    ],
    isEnding: true
  },
  {
    id: 11,
    text: "Yay! Friendship restored! ✨ Makasih udah mainin ini sampe abis. Gua beneran bersyukur punya temen kaya kalian. Let's make more memories together! 🎮",
    character: 'hopeful',
    choices: [
      { text: "Mulai lagi dari awal", nextScene: 0 },
      { text: "Tutup", nextScene: -1 }
    ],
    isEnding: true
  }
];

// Typewriter hook
function useTypewriter(text: string, speed: number = 40, isActive: boolean = true) {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const indexRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isActive) {
      setDisplayedText(text);
      setIsComplete(true);
      return;
    }

    setDisplayedText('');
    setIsComplete(false);
    indexRef.current = 0;

    const typeNext = () => {
      if (indexRef.current < text.length) {
        setDisplayedText(text.slice(0, indexRef.current + 1));
        indexRef.current++;
        timeoutRef.current = setTimeout(typeNext, speed);
      } else {
        setIsComplete(true);
      }
    };

    timeoutRef.current = setTimeout(typeNext, speed);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, speed, isActive]);

  const skip = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setDisplayedText(text);
    setIsComplete(true);
  }, [text]);

  return { displayedText, isComplete, skip };
}

function App() {
  const [currentScene, setCurrentScene] = useState(0);
  const [showChoices, setShowChoices] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [showStartScreen, setShowStartScreen] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const scene = scenes[currentScene];
  const { displayedText, isComplete, skip } = useTypewriter(
    scene.text,
    35,
    !showStartScreen
  );

  // Background music URL - using a royalty-free emotional piano track
  const bgmUrl = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

  useEffect(() => {
    if (isComplete) {
      const timer = setTimeout(() => {
        setShowChoices(true);
      }, 300);
      return () => clearTimeout(timer);
    } else {
      setShowChoices(false);
    }
  }, [isComplete]);

  useEffect(() => {
    audioRef.current = new Audio(bgmUrl);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          // Auto-play blocked, user needs to interact first
        });
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  const handleChoice = (choice: Choice) => {
    if (choice.nextScene === -1) {
      // Close button - just show a message
      alert('Makasih udah main! 💕');
      return;
    }
    
    setCurrentScene(choice.nextScene);
    setShowChoices(false);
  };

  const handleStart = () => {
    setShowStartScreen(false);
    // Try to play music after user interaction
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsMusicPlaying(true);
      }).catch(() => {
        // Will need manual toggle
      });
    }
  };

  const getCharacterImage = () => {
    switch (scene.character) {
      case 'apologetic':
        return '/character-apologetic.png';
      case 'hopeful':
        return '/character-hopeful.png';
      default:
        return null;
    }
  };

  if (showStartScreen) {
    return (
      <div className="vn-container">
        <div 
          className="start-screen"
          style={{ backgroundImage: 'url(/bg-sunset.jpg)' }}
        >
          <div className="start-overlay" />
          <div className="start-content">
            <Sparkles className="start-icon" size={48} />
            <h1 className="start-title">A Message From Heart</h1>
            <p className="start-subtitle">Sebuah permintaan maaf yang tulus...</p>
            <button className="start-button" onClick={handleStart}>
              <Heart size={20} />
              Mulai
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="vn-container">
      {/* Background */}
      <div 
        className="vn-background"
        style={{ backgroundImage: 'url(/bg-sunset.jpg)' }}
      />
      
      {/* Music Toggle */}
      <button 
        className={`music-toggle ${isMusicPlaying ? 'playing' : ''}`}
        onClick={toggleMusic}
      >
        {isMusicPlaying ? <Music size={24} /> : <VolumeX size={24} />}
      </button>

      {/* Character */}
      {getCharacterImage() && (
        <div className={`character-container ${scene.character}`}>
          <img 
            src={getCharacterImage()!} 
            alt="Character" 
            className="character-image"
          />
        </div>
      )}

      {/* Dialogue Box */}
      <div className="dialogue-box" onClick={skip}>
        <div className="dialogue-header">
          <MessageCircle size={18} />
          <span>Apip</span>
        </div>
        <div className="dialogue-text">
          {displayedText}
          {!isComplete && <span className="cursor">|</span>}
        </div>
        {isComplete && (
          <div className="click-hint">
            Pilih jawaban di bawah...
          </div>
        )}
      </div>

      {/* Choices */}
      {showChoices && (
        <div className="choices-container">
          {scene.choices.map((choice, index) => (
            <button
              key={index}
              className="choice-button"
              onClick={() => handleChoice(choice)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {choice.text}
            </button>
          ))}
        </div>
      )}

      {/* Progress indicator */}
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ width: `${((currentScene + 1) / scenes.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default App;
