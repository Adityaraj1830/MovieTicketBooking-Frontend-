import React, { useState } from 'react';
import { Star, Heart, MapPin, Clock, ArrowRight } from 'lucide-react';
import { featuredDestinations } from '../data/destinations';
import { Destination } from '../types/travel';

interface FeaturedDestinationsProps {
  onDestinationSelect: (destination: Destination) => void;
}

const FeaturedDestinations: React.FC<FeaturedDestinationsProps> = ({ onDestinationSelect }) => {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filter, setFilter] = useState<string>('all');

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const filteredDestinations = filter === 'all' 
    ? featuredDestinations 
    : featuredDestinations.filter(dest => dest.category === filter);

  const categories = [
    { id: 'all', label: 'All Destinations' },
    { id: 'beach', label: 'Beach' },
    { id: 'mountain', label: 'Mountain' },
    { id: 'city', label: 'City' },
    { id: 'historical', label: 'Historical' },
    { id: 'adventure', label: 'Adventure' },
    { id: 'luxury', label: 'Luxury' }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Featured Destinations
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Discover handpicked destinations that offer unforgettable experiences, 
            from pristine beaches to majestic mountains.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                filter === category.id
                  ? 'bg-gradient-to-r from-coral-500 to-sky-500 text-white shadow-lg'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination) => (
            <div
              key={destination.id}
              className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={destination.images[0]}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                
                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(destination.id)}
                  className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors"
                >
                  <Heart 
                    className={`w-5 h-5 ${
                      favorites.includes(destination.id) 
                        ? 'text-red-500 fill-current' 
                        : 'text-gray-600 dark:text-gray-400'
                    }`} 
                  />
                </button>

                {/* Price Badge */}
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-sm font-bold text-gray-900 dark:text-white">
                    {destination.currency}{destination.price.toLocaleString()}
                  </span>
                  {destination.originalPrice && (
                    <span className="text-xs text-gray-500 line-through ml-1">
                      {destination.currency}{destination.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-4 left-4 bg-gradient-to-r from-coral-500 to-sky-500 text-white px-3 py-1 rounded-full text-xs font-medium capitalize">
                  {destination.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Location */}
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{destination.country}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {destination.name}
                </h3>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                  {destination.shortDescription}
                </p>

                {/* Rating & Duration */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {destination.rating}
                    </span>
                    <span className="text-sm text-gray-500">
                      ({destination.reviewCount})
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-gray-600 dark:text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{destination.duration}</span>
                  </div>
                </div>

                {/* Book Button */}
                <button
                  onClick={() => onDestinationSelect(destination)}
                  className="w-full bg-gradient-to-r from-coral-500 to-sky-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2 group"
                >
                  <span>Explore Details</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-8 py-4 rounded-xl font-medium border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            View All Destinations
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;