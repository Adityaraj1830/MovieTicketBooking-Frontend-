import React, { useState } from 'react';
import { Filter, Grid, List } from 'lucide-react';
import { getContentByType } from '../data/content';
import ContentCard from '../components/ContentCard';

const Series: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popularity');
  const [filterGenre, setFilterGenre] = useState('all');
  const [filterRating, setFilterRating] = useState('all');

  const series = getContentByType('series');
  const genres = ['all', ...Array.from(new Set(series.flatMap(s => s.genre)))];

  const filteredSeries = series
    .filter(show => filterGenre === 'all' || show.genre.includes(filterGenre))
    .filter(show => {
      if (filterRating === 'all') return true;
      const rating = parseFloat(filterRating);
      return show.rating >= rating;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'release':
          return new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime();
        case 'title':
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">TV Series</h1>
          <p className="text-gray-400">Binge-watch the best series from around the world</p>
        </div>

        {/* Filters and Controls */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap items-center gap-4">
            {/* Genre Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={filterGenre}
                onChange={(e) => setFilterGenre(e.target.value)}
                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                {genres.map(genre => (
                  <option key={genre} value={genre}>
                    {genre === 'all' ? 'All Genres' : genre}
                  </option>
                ))}
              </select>
            </div>

            {/* Rating Filter */}
            <select
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="all">All Ratings</option>
              <option value="8.0">8.0+ Stars</option>
              <option value="7.0">7.0+ Stars</option>
              <option value="6.0">6.0+ Stars</option>
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="popularity">Popularity</option>
              <option value="rating">Rating</option>
              <option value="release">Release Date</option>
              <option value="title">Title</option>
            </select>
          </div>

          {/* View Mode Toggle */}
          <div className="flex bg-gray-800 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-red-600 text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' 
                  ? 'bg-red-600 text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-400">
            Showing {filteredSeries.length} series
          </p>
        </div>

        {/* Content Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6' 
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
        }`}>
          {filteredSeries.map((show) => (
            <ContentCard 
              key={show.id} 
              content={show} 
              size={viewMode === 'grid' ? 'medium' : 'large'}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredSeries.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Filter className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-semibold mb-2">No series found</h3>
              <p>Try adjusting your filters to see more results</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Series;