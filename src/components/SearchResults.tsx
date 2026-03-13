import React, { useState } from 'react';
import { ArrowLeft, Filter, SlidersHorizontal, Star, Heart, MapPin, Clock } from 'lucide-react';
import { featuredDestinations } from '../data/destinations';
import { Destination } from '../types/travel';

interface SearchResultsProps {
  searchQuery: any;
  onDestinationSelect: (destination: Destination) => void;
  onBackToHome: () => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ 
  searchQuery, 
  onDestinationSelect, 
  onBackToHome 
}) => {
  const [filters, setFilters] = useState({
    priceRange: [0, 300000],
    rating: 0,
    category: 'all',
    difficulty: 'all'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter destinations based on search query and filters
  const filteredDestinations = featuredDestinations.filter(destination => {
    const matchesSearch = !searchQuery.destination || 
      destination.name.toLowerCase().includes(searchQuery.destination.toLowerCase()) ||
      destination.country.toLowerCase().includes(searchQuery.destination.toLowerCase());
    
    const matchesPrice = destination.price >= filters.priceRange[0] && 
      destination.price <= filters.priceRange[1];
    
    const matchesRating = destination.rating >= filters.rating;
    
    const matchesCategory = filters.category === 'all' || 
      destination.category === filters.category;
    
    const matchesDifficulty = filters.difficulty === 'all' || 
      destination.difficulty === filters.difficulty;

    return matchesSearch && matchesPrice && matchesRating && matchesCategory && matchesDifficulty;
  });

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'beach', label: 'Beach' },
    { id: 'mountain', label: 'Mountain' },
    { id: 'city', label: 'City' },
    { id: 'historical', label: 'Historical' },
    { id: 'adventure', label: 'Adventure' },
    { id: 'luxury', label: 'Luxury' }
  ];

  const difficulties = [
    { id: 'all', label: 'All Levels' },
    { id: 'easy', label: 'Easy' },
    { id: 'moderate', label: 'Moderate' },
    { id: 'challenging', label: 'Challenging' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBackToHome}
              className="p-2 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Search Results
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {filteredDestinations.length} destinations found
                {searchQuery.destination && ` for "${searchQuery.destination}"`}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* View Mode Toggle */}
            <div className="flex bg-white dark:bg-gray-800 rounded-xl p-1 border border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-coral-500 text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                  <div className="bg-current rounded-sm"></div>
                  <div className="bg-current rounded-sm"></div>
                  <div className="bg-current rounded-sm"></div>
                  <div className="bg-current rounded-sm"></div>
                </div>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-coral-500 text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 bg-white dark:bg-gray-800 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-80 flex-shrink-0`}>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
                Filters
              </h3>

              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Price Range
                </label>
                <div className="space-y-3">
                  <input
                    type="range"
                    min="0"
                    max="300000"
                    step="10000"
                    value={filters.priceRange[1]}
                    onChange={(e) => setFilters(prev => ({
                      ...prev,
                      priceRange: [0, parseInt(e.target.value)]
                    }))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                  />
                  <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span>₹0</span>
                    <span>₹{filters.priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Minimum Rating
                </label>
                <div className="space-y-2">
                  {[4.5, 4.0, 3.5, 3.0, 0].map((rating) => (
                    <label key={rating} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={filters.rating === rating}
                        onChange={(e) => setFilters(prev => ({
                          ...prev,
                          rating: parseFloat(e.target.value)
                        }))}
                        className="text-coral-500 focus:ring-coral-500"
                      />
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          {rating === 0 ? 'Any rating' : `${rating}+ stars`}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Category
                </label>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <label key={category.id} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={category.id}
                        checked={filters.category === category.id}
                        onChange={(e) => setFilters(prev => ({
                          ...prev,
                          category: e.target.value
                        }))}
                        className="text-coral-500 focus:ring-coral-500"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {category.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Difficulty */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Difficulty Level
                </label>
                <div className="space-y-2">
                  {difficulties.map((difficulty) => (
                    <label key={difficulty.id} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="difficulty"
                        value={difficulty.id}
                        checked={filters.difficulty === difficulty.id}
                        onChange={(e) => setFilters(prev => ({
                          ...prev,
                          difficulty: e.target.value
                        }))}
                        className="text-coral-500 focus:ring-coral-500"
                      />
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {difficulty.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => setFilters({
                  priceRange: [0, 300000],
                  rating: 0,
                  category: 'all',
                  difficulty: 'all'
                })}
                className="w-full text-coral-600 dark:text-coral-400 text-sm font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            {filteredDestinations.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No destinations found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your search criteria or filters
                </p>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2' 
                  : 'grid-cols-1'
              }`}>
                {filteredDestinations.map((destination) => (
                  <div
                    key={destination.id}
                    className={`bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer ${
                      viewMode === 'list' ? 'flex' : ''
                    }`}
                    onClick={() => onDestinationSelect(destination)}
                  >
                    <div className={`relative ${viewMode === 'list' ? 'w-80 flex-shrink-0' : 'h-48'} overflow-hidden`}>
                      <img
                        src={destination.images[0]}
                        alt={destination.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-gray-800/90 rounded-full">
                        <Heart className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                      </div>
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-coral-500 to-sky-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        {destination.currency}{destination.price.toLocaleString()}
                      </div>
                    </div>

                    <div className="p-6 flex-1">
                      <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 mb-2">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{destination.country}</span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {destination.name}
                      </h3>

                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                        {destination.shortDescription}
                      </p>

                      <div className="flex items-center justify-between">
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
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;