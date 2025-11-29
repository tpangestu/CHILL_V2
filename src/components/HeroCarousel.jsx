import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Info, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';

const HeroCarousel = ({ movies, onMovieClick }) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  // Auto slide every 3 seconds
  useEffect(() => {
    if (!movies || movies.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [movies]);

  if (!movies || movies.length === 0) return null;

  const currentMovie = movies[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + movies.length) % movies.length);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length);
  };

  const handlePlayClick = () => {
    navigate('/watch', { state: { movie: currentMovie, isPremium: currentMovie.isPremium } });
  };

  // const handleDotClick = (index) => {
  //   setIsAutoPlaying(false);
  //   setCurrentIndex(index);
  // };

  return (
    <div className="relative w-full overflow-hidden mb-24 md:mb-64 md:h-[100vh]" style={{ aspectRatio: '16/9' }}>
      {/* Background Image with transition */}
      <div className="absolute inset-0">
        <img
          src={currentMovie.imageLandscape}
          alt={currentMovie.title}
          className="w-full h-full object-cover transition-opacity duration-1000"
          style={{ objectPosition: 'center' }}
        />
      </div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />

      {/* Navigation Arrows - Hidden on mobile, visible on desktop */}
      <button
        onClick={handlePrevious}
        className="hidden md:flex absolute left-4 top-1/3 -translate-y-1/2 z-10 w-12 h-12 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-gray-600 rounded-full items-center justify-center text-white transition-all hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        className="hidden md:flex absolute right-4 top-1/3 -translate-y-1/2 z-10 w-12 h-12 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-gray-600 rounded-full items-center justify-center text-white transition-all hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Content */}
      <div className="absolute inset-0 flex items-end md:items-end">
        <div className="px-4 md:px-12 lg:px-24 max-w-3xl w-full pb-6 md:pb-24">
          <h1 className="text-white text-lg md:text-4xl lg:text-5xl font-bold mb-2 md:mb-6 drop-shadow-2xl">
            {currentMovie.title}
          </h1>

          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-4">
            <span className="text-yellow-400 text-xs md:text-base">★ {currentMovie.rating}</span>
            <span className="text-gray-300 text-xs md:text-base">{currentMovie.genre}</span>
            <span className="text-gray-300 text-xs md:text-base">{currentMovie.duration}</span>
          </div>

          {currentMovie.sinopsis && (
            <p className="text-gray-200 text-xs md:text-base mb-3 md:mb-6 line-clamp-2 md:line-clamp-3 drop-shadow-lg">
              {currentMovie.sinopsis}
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2 md:gap-4">
            <button
              onClick={handlePlayClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 md:px-8 py-1.5 md:py-3 rounded-md font-semibold text-xs md:text-base flex items-center gap-1 md:gap-2 transition-all hover:scale-105 shadow-lg"
            >
              <Play className="w-3 md:w-5 h-3 md:h-5 fill-current" />
              Mulai
            </button>
            <button
              onClick={() => onMovieClick(currentMovie)}
              className="bg-gray-600/80 hover:bg-gray-600 backdrop-blur-sm text-white px-3 md:px-8 py-1.5 md:py-3 rounded-md font-semibold text-xs md:text-base flex items-center gap-1 md:gap-2 transition-all hover:scale-105 border border-gray-500"
            >
              <Info className="w-3 md:w-5 h-3 md:h-5" />
              Selengkapnya
            </button>
          </div>
        </div>
      </div>

      {/* Volume Toggle */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-4 md:bottom-24 right-4 md:right-6 w-8 h-8 md:w-12 md:h-12 bg-black/60 hover:bg-black/80 backdrop-blur-sm border border-gray-600 rounded-full flex items-center justify-center text-white transition-all hover:scale-110"
        aria-label="Toggle volume"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 md:w-6 md:h-6" />
        ) : (
          <Volume2 className="w-4 h-4 md:w-6 md:h-6" />
        )}
      </button>

      {/* Dots Indicator */}
      {/* <div className="absolute bottom-24 md:bottom-32 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex
                ? 'bg-blue-600 w-8'
                : 'bg-gray-400 hover:bg-gray-300'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div> */}
    </div>
  );
};

export default HeroCarousel;
