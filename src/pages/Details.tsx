import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Plus, Check, Star, Calendar, Clock, Globe, ArrowLeft } from 'lucide-react';
import { getContentById } from '../data/content';
import { useCineStream } from '../context/CineStreamContext';
import ContentCarousel from '../components/ContentCarousel';
import { contentData } from '../data/content';

const Details: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { watchlist, addToWatchlist, removeFromWatchlist } = useCineStream();
  const [activeTab, setActiveTab] = useState<'overview' | 'cast' | 'reviews'>('overview');

  const content = id ? getContentById(id) : null;
  const isInWatchlist = content ? watchlist.some(item => item.id === content.id) : false;
  const similarContent = contentData.filter(c => 
    c.id !== content?.id && 
    c.type === content?.type &&
    c.genre.some(g => content?.genre.includes(g))
  ).slice(0, 10);

  if (!content) {
    return (
      <div className="min-h-screen bg-gray-900 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Content not found</h1>
          <Link to="/" className="text-red-500 hover:text-red-400">
            Go back to home
          </Link>
        </div>
      </div>
    );
  }

  const handleWatchlistToggle = () => {
    if (isInWatchlist) {
      removeFromWatchlist(content.id);
    } else {
      addToWatchlist(content);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'cast', label: 'Cast & Crew' },
    { id: 'reviews', label: 'Reviews' }
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <div className="relative h-screen">
        <div className="absolute inset-0">
          <img
            src={content.banner}
            alt={content.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            {/* Back Button */}
            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-8 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </Link>

            <div className="max-w-2xl">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                {content.title}
              </h1>

              <div className="flex items-center space-x-4 mb-6 text-white">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="text-lg font-medium">{content.rating}</span>
                </div>
                <span className="text-lg">{content.duration}</span>
                <span className="text-lg">{new Date(content.releaseDate).getFullYear()}</span>
                <span className="bg-red-600 px-3 py-1 rounded text-sm font-medium capitalize">
                  {content.type}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {content.genre.map((genre) => (
                  <span
                    key={genre}
                    className="px-3 py-1 bg-gray-800/60 backdrop-blur-sm rounded-full text-white text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <p className="text-xl text-gray-200 mb-8 leading-relaxed">
                {content.description}
              </p>

              <div className="flex items-center space-x-4">
                <Link
                  to={`/book/${content.id}`}
                  className="flex items-center space-x-2 bg-white text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-200 transition-colors"
                >
                  <Play className="w-6 h-6" />
                  <span>Book Tickets</span>
                </Link>

                <button
                  onClick={handleWatchlistToggle}
                  className="flex items-center space-x-2 bg-gray-600/60 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-600/80 transition-colors"
                >
                  {isInWatchlist ? (
                    <>
                      <Check className="w-6 h-6" />
                      <span>In Watchlist</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-6 h-6" />
                      <span>Add to Watchlist</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Tabs */}
        <div className="border-b border-gray-800 mb-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-red-500 text-red-500'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mb-16">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-bold text-white mb-4">Synopsis</h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  {content.description}
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Details</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-gray-400" />
                      <div>
                        <span className="text-gray-400">Release Date: </span>
                        <span className="text-white">
                          {new Date(content.releaseDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-gray-400" />
                      <div>
                        <span className="text-gray-400">Duration: </span>
                        <span className="text-white">{content.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Globe className="w-5 h-5 text-gray-400" />
                      <div>
                        <span className="text-gray-400">Language: </span>
                        <span className="text-white">{content.language}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">Genres</h4>
                  <div className="flex flex-wrap gap-2">
                    {content.genre.map((genre) => (
                      <span
                        key={genre}
                        className="px-3 py-1 bg-gray-800 rounded-full text-white text-sm"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cast' && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Cast & Crew</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {content.cast.map((actor) => (
                  <div key={actor.id} className="text-center">
                    <img
                      src={actor.image}
                      alt={actor.name}
                      className="w-24 h-24 rounded-full object-cover mx-auto mb-3"
                    />
                    <h4 className="text-white font-medium">{actor.name}</h4>
                    <p className="text-gray-400 text-sm">{actor.character}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">User Reviews</h3>
              <div className="space-y-6">
                {[1, 2, 3].map((review) => (
                  <div key={review} className="bg-gray-800 rounded-lg p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <img
                        src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2"
                        alt="User"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h4 className="text-white font-medium">John Doe</h4>
                        <div className="flex items-center space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-300">
                      Amazing {content.type}! The story was captivating and the characters were well-developed. 
                      Highly recommend watching this.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Similar Content */}
        {similarContent.length > 0 && (
          <ContentCarousel 
            title={`More ${content.type === 'movie' ? 'Movies' : content.type === 'series' ? 'Series' : content.type === 'anime' ? 'Anime' : 'K-Dramas'} Like This`}
            content={similarContent}
            size="medium"
          />
        )}
      </div>
    </div>
  );
};

export default Details;