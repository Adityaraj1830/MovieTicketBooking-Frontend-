import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import { Content } from '../types/cinestream';

interface HeroProps {
  featuredContent: Content;
}

const Hero: React.FC<HeroProps> = ({ featuredContent }) => {
  const [isMuted, setIsMuted] = React.useState(true);

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={featuredContent.banner}
          alt={featuredContent.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            {featuredContent.title}
          </h1>

          {/* Meta Info */}
          <div className="flex items-center space-x-4 mb-6 text-white">
            <span className="bg-red-600 px-3 py-1 rounded text-sm font-medium">
              {featuredContent.rating} ★
            </span>
            <span className="text-lg">{featuredContent.duration}</span>
            <span className="text-lg">{new Date(featuredContent.releaseDate).getFullYear()}</span>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-2 mb-6">
            {featuredContent.genre.map((genre) => (
              <span
                key={genre}
                className="px-3 py-1 bg-gray-800/60 backdrop-blur-sm rounded-full text-white text-sm"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-xl text-gray-200 mb-8 leading-relaxed max-w-xl">
            {featuredContent.description}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <Link
              to={`/book/${featuredContent.id}`}
              className="flex items-center space-x-2 bg-white text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-200 transition-colors"
            >
              <Play className="w-6 h-6" />
              <span>Book Tickets</span>
            </Link>
            
            <Link
              to={`/details/${featuredContent.id}`}
              className="flex items-center space-x-2 bg-gray-600/60 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-600/80 transition-colors"
            >
              <Info className="w-6 h-6" />
              <span>More Info</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Audio Control */}
      <button
        onClick={() => setIsMuted(!isMuted)}
        className="absolute bottom-8 right-8 w-12 h-12 bg-gray-800/60 backdrop-blur-sm border-2 border-gray-600 rounded-full flex items-center justify-center hover:border-white transition-colors"
      >
        {isMuted ? (
          <VolumeX className="w-6 h-6 text-white" />
        ) : (
          <Volume2 className="w-6 h-6 text-white" />
        )}
      </button>
    </div>
  );
};

export default Hero;