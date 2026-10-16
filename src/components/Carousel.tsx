import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface CarouselItem {
  id: number;
  title: string;
  description: string;
  buttonText: string;
  buttonAction: () => void;
  // Custom element to represent the card illustration exactly
  renderIllustration: () => React.ReactNode;
}

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides: CarouselItem[] = [
    {
      id: 1,
      title: "Test your digital skills",
      description: "Take this simple test that will help you understand your digital skills level. When you complete the test you will get a detailed report with a description of your average level.",
      buttonText: "Test your digital skills now",
      buttonAction: () => alert("Starting Digital Skills Assessment Tool..."),
      renderIllustration: () => (
        <div className="bg-[#e1f3f5] rounded-3xl p-6 flex flex-col items-center justify-between border-2 border-white/10 w-full max-w-[340px] aspect-square mx-auto shadow-lg relative overflow-hidden">
          <div className="text-[10px] text-[#006a73] font-black uppercase tracking-wider bg-white/80 px-3 py-1 rounded-full border border-[#006a73]/20 self-center">
            TAKE A DIGITAL SKILLS TEST
          </div>
          
          {/* Beautiful monitor and green progress circle styling */}
          <div className="relative flex items-center justify-center w-full my-4">
            {/* Monitor representation */}
            <div className="w-36 h-24 bg-white rounded-xl border-4 border-gray-300 shadow-md flex flex-col p-1.5 z-10">
              <div className="flex gap-1 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
              </div>
              <div className="flex-grow bg-[#f0fdf4] border border-green-100 rounded p-1 flex flex-col justify-between">
                <div className="w-2/3 h-2 bg-[#006a73]/30 rounded"></div>
                <div className="w-full h-1.5 bg-gray-200 rounded"></div>
                <div className="w-1/2 h-1.5 bg-gray-200 rounded"></div>
              </div>
            </div>
            {/* Monitor Stand */}
            <div className="absolute top-[88px] w-6 h-6 bg-gray-400 rounded-b z-0"></div>
            <div className="absolute top-[108px] w-14 h-2 bg-gray-400 rounded-full z-0"></div>

            {/* Glowing Green Progress Arc representing the one in screenshot */}
            <div className="absolute -left-3 top-2 w-32 h-32 rounded-full border-8 border-[#10b981] border-r-transparent border-b-transparent transform -rotate-12"></div>
          </div>

          {/* Styled pointing person representing the illustration */}
          <div className="text-center">
            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Interactive Evaluation</p>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "10 million of you on Europass!",
      description: "Europass has officially reached 10 million registered users, continuing to grow not only in numbers but also in the trust it builds with individuals across Europe and beyond. Millions of people chose Europass to support their career and learning journeys, using the platform’s tools to create CVs, explore opportunities, and better understand and communicate their skills and experiences.",
      buttonText: "Read more",
      buttonAction: () => alert("Redirecting to 10 Million registered users article..."),
      renderIllustration: () => (
        <div className="bg-[#0f172a]/45 rounded-3xl p-6 flex flex-col items-center justify-between border border-white/10 w-full max-w-[340px] aspect-square mx-auto shadow-lg relative overflow-hidden">
          <div className="text-[10px] text-yellow-400 font-extrabold uppercase tracking-widest bg-black/40 px-3 py-1 rounded-full border border-yellow-400/20">
            Celebrating Milestone
          </div>

          <div className="text-center my-4 space-y-2">
            <div className="text-4xl font-black text-white leading-none">10 MILLION</div>
            <div className="text-xs font-bold text-gray-300 uppercase tracking-widest">Of You On Europass!</div>
          </div>

          {/* Abstract network pattern indicating connection */}
          <div className="flex gap-1.5 justify-center py-2">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></span>
            <span className="w-2.5 h-2.5 bg-blue-400 rounded-full"></span>
            <span className="w-2.5 h-2.5 bg-[#f5c225] rounded-full"></span>
          </div>

          <p className="text-[10px] text-gray-300 font-semibold text-center uppercase tracking-wider leading-relaxed">
            Connecting Careers Across Europe
          </p>
        </div>
      )
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const currentSlide = slides[currentIndex];

  return (
    <div className="w-full max-w-md mx-auto eu-carousel-gradient rounded-[1px] text-white py-12 px-6 flex flex-col justify-between relative overflow-hidden min-h-[640px] shadow-2xl">
      {/* Decorative vector shape background representing the background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Slide Title and Description */}
      <div className="space-y-4 text-center z-10">
        <h2 className="text-3xl font-black tracking-tight leading-tight px-2 font-sans">
          {currentSlide.title}
        </h2>
        <p className="text-xs leading-relaxed text-gray-200/90 font-medium px-4 max-w-sm mx-auto">
          {currentSlide.description}
        </p>
      </div>

      {/* Styled Illustration Card centered */}
      <div className="my-8 z-10 flex items-center justify-center">
        {currentSlide.renderIllustration()}
      </div>

      {/* Action Button */}
      <div className="text-center z-10 pb-4">
        <button
          onClick={currentSlide.buttonAction}
          className="bg-white text-[#003399] hover:bg-gray-100 font-black px-10 py-3.5 rounded-full text-xs shadow-md transition-all active:scale-95 cursor-pointer"
        >
          {currentSlide.buttonText}
        </button>
      </div>

      {/* Indicators and manual navigation controls at the bottom */}
      <div className="flex items-center justify-center gap-6 z-10 mt-2">
        {/* Play/Pause Toggle */}
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="text-white/70 hover:text-white transition-colors cursor-pointer"
        >
          {isPlaying ? (
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><rect x="4" y="4" width="4" height="16" /><rect x="16" y="4" width="4" height="16" /></svg>
          ) : (
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><polygon points="5,3 19,12 5,21" /></svg>
          )}
        </button>

        {/* Dynamic Dots */}
        <div className="flex items-center gap-2">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => setCurrentIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                index === currentIndex ? 'bg-white scale-125' : 'bg-white/40 hover:bg-white/60'
              }`}
            ></button>
          ))}
        </div>

        {/* Slide Fraction Indicator */}
        <span className="text-[10px] font-bold text-white/70 uppercase">
          {currentIndex + 1} of {slides.length}
        </span>
      </div>

      {/* Arrow Buttons on the Sides */}
      <button 
        onClick={handlePrev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/10 hover:bg-black/20 p-2.5 rounded-full text-white transition-colors cursor-pointer z-20"
      >
        <ChevronLeft className="w-5 h-5 stroke-[3]" />
      </button>
      <button 
        onClick={handleNext}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/10 hover:bg-black/20 p-2.5 rounded-full text-white transition-colors cursor-pointer z-20"
      >
        <ChevronRight className="w-5 h-5 stroke-[3]" />
      </button>
    </div>
  );
}
