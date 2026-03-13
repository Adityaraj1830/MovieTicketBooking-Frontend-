import React from 'react';
import Hero from '../components/Hero';
import ContentCarousel from '../components/ContentCarousel';
import { contentData, getTrendingContent, getPopularContent, getNewReleases } from '../data/content';

const Home: React.FC = () => {
  const featuredContent = contentData[0]; // Featured content for hero
  const trendingContent = getTrendingContent();
  const popularContent = getPopularContent();
  const newReleases = getNewReleases();

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Hero Section */}
      <Hero featuredContent={featuredContent} />

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <ContentCarousel 
          title="Trending Now" 
          content={trendingContent}
          size="large"
        />
        
        <ContentCarousel 
          title="New Releases" 
          content={newReleases}
          size="medium"
        />
        
        <ContentCarousel 
          title="Popular in India" 
          content={popularContent}
          size="medium"
        />
        
        <ContentCarousel 
          title="Top Rated" 
          content={contentData.filter(c => c.rating >= 8.5)}
          size="medium"
        />
      </div>
    </div>
  );
};

export default Home;