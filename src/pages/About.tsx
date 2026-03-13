import React from 'react';
import { Play, Code, Palette, Zap } from 'lucide-react';

const About: React.FC = () => {
  const technologies = [
    { name: 'React', description: 'Frontend framework for building user interfaces' },
    { name: 'TypeScript', description: 'Type-safe JavaScript for better development experience' },
    { name: 'React Router', description: 'Declarative routing for React applications' },
    { name: 'Tailwind CSS', description: 'Utility-first CSS framework for rapid UI development' },
    { name: 'Lucide React', description: 'Beautiful & consistent icon toolkit' },
    { name: 'Context API', description: 'State management for React applications' }
  ];

  const features = [
    {
      icon: Play,
      title: 'Content Discovery',
      description: 'Browse movies, series, anime, and K-dramas with advanced filtering and search capabilities.'
    },
    {
      icon: Code,
      title: 'Modern Architecture',
      description: 'Built with React, TypeScript, and modern web development best practices.'
    },
    {
      icon: Palette,
      title: 'Netflix-Style UI',
      description: 'Cinematic design with dark theme, smooth animations, and responsive layout.'
    },
    {
      icon: Zap,
      title: 'Seamless Booking',
      description: 'Complete ticket booking flow with seat selection and payment simulation.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-red-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Play className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
              CineStream
            </h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            A modern, Netflix-style movie ticket booking and content browsing web application 
            built to showcase frontend development skills using React, TypeScript, and Tailwind CSS.
          </p>
        </div>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-red-600/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => (
              <div key={index} className="bg-gray-800 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{tech.name}</h3>
                <p className="text-gray-400 text-sm">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Project Info */}
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">About This Project</h2>
          <p className="text-gray-400 mb-6 max-w-3xl mx-auto">
            CineStream is a frontend-only demonstration project that showcases modern web development 
            techniques and user interface design. It features a complete movie booking experience 
            with content browsing, detailed information pages, and a simulated ticket booking system.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-gray-700 px-3 py-1 rounded-full text-gray-300">Frontend Only</span>
            <span className="bg-gray-700 px-3 py-1 rounded-full text-gray-300">Responsive Design</span>
            <span className="bg-gray-700 px-3 py-1 rounded-full text-gray-300">Dark Theme</span>
            <span className="bg-gray-700 px-3 py-1 rounded-full text-gray-300">Mock Data</span>
            <span className="bg-gray-700 px-3 py-1 rounded-full text-gray-300">Local Storage</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;