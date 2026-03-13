import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Info, Plus, Check, Star } from 'lucide-react';
import { Content } from '../types/cinestream';
import { useCineStream } from '../context/CineStreamContext';

interface ContentCardProps {
  content: Content;
  size?: 'small' | 'medium' | 'large';
}

const ContentCard: React.FC<ContentCardProps> = ({ content, size = 'medium' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { watchlist, addToWatchlist, removeFromWatchlist } = useCineStream();
  
  const isInWatchlist = watchlist.some(item => item.id === content.id);

  const handleWatchlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isInWatchlist) {
      removeFromWatchlist(content.id);
    } else {
      addToWatchlist(content);
    }
  };

  const sizeClasses = {
    small: 'w-40 h-60',
    medium: 'w-48 h-72',
    large: 'w-56 h-80'
  };

  return (
    <Link
      to={`/details/${content.id}`}
      className={`relative ${sizeClasses[size]} flex-shrink-0 group cursor-pointer`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Poster Image */}
      <div className="relative w-full h-full rounded-xl overflow-hidden">
        <img
          src={content.poster}
          alt={content.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Content Info Overlay */}
        <div className={`absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          isHovered ? 'pointer-events-auto' : 'pointer-events-none'
        }`}>
          {/* Action Buttons */}
          <div className="flex items-center space-x-2 mb-3">
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
              <Play className="w-5 h-5 text-black ml-1" />
            </button>
            <button
              onClick={handleWatchlistToggle}
              className="w-10 h-10 bg-gray-800/80 border-2 border-gray-600 rounded-full flex items-center justify-center hover:border-white transition-colors"
            >
              {isInWatchlist ? (
                <Check className="w-5 h-5 text-green-400" />
              ) : (
                <Plus className="w-5 h-5 text-white" />
              )}
            </button>
            <Link
              to={`/details/${content.id}`}
              className="w-10 h-10 bg-gray-800/80 border-2 border-gray-600 rounded-full flex items-center justify-center hover:border-white transition-colors"
            >
              <Info className="w-5 h-5 text-white" />
            </Link>
          </div>

          {/* Content Details */}
          <div className="text-white">
            <h3 className="font-bold text-sm mb-1 line-clamp-2">{content.title}</h3>
            <div className="flex items-center space-x-2 text-xs text-gray-300">
              <div className="flex items-center space-x-1">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span>{content.rating}</span>
              </div>
              <span>•</span>
              <span>{content.duration}</span>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {content.genre.slice(0, 2).map((genre) => (
                <span
                  key={genre}
                  className="px-2 py-1 bg-gray-800/60 rounded text-xs"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm rounded-lg px-2 py-1">
          <div className="flex items-center space-x-1">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-white text-xs font-medium">{content.rating}</span>
          </div>
        </div>

        {/* Type Badge */}
        <div className="absolute top-2 right-2 bg-gradient-to-r from-red-600 to-purple-600 rounded-lg px-2 py-1">
          <span className="text-white text-xs font-medium capitalize">{content.type}</span>
        </div>
      </div>
    </Link>
  );
};

export default ContentCard;