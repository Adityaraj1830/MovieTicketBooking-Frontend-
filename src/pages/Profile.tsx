import React, { useState } from 'react';
import { User, Bookmark, Calendar, Settings, LogOut } from 'lucide-react';
import { useCineStream } from '../context/CineStreamContext';
import { Link } from 'react-router-dom';

const Profile: React.FC = () => {
  const { user, watchlist, bookings, logout } = useCineStream();
  const [activeTab, setActiveTab] = useState<'bookings' | 'watchlist' | 'settings'>('bookings');

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Please log in to view your profile</h1>
          <Link to="/login" className="text-red-500 hover:text-red-400">
            Go to login
          </Link>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'bookings', label: 'My Bookings', icon: Calendar },
    { id: 'watchlist', label: 'Watchlist', icon: Bookmark },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-gray-800 rounded-lg p-8 mb-8">
          <div className="flex items-center space-x-6">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover"
            />
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">{user.name}</h1>
              <p className="text-gray-400 mb-4">{user.email}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span>{bookings.length} Bookings</span>
                <span>•</span>
                <span>{watchlist.length} Watchlist Items</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-800 mb-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-red-500 text-red-500'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'bookings' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">My Bookings</h2>
              {bookings.length === 0 ? (
                <div className="text-center py-16">
                  <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">No bookings yet</h3>
                  <p className="text-gray-400 mb-6">Start exploring and book your first movie!</p>
                  <Link
                    to="/"
                    className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
                  >
                    Browse Movies
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="bg-gray-800 rounded-lg overflow-hidden">
                      <div className="flex">
                        <img
                          src={booking.contentPoster}
                          alt={booking.contentTitle}
                          className="w-24 h-36 object-cover"
                        />
                        <div className="p-4 flex-1">
                          <h3 className="text-white font-medium mb-2">{booking.contentTitle}</h3>
                          <div className="space-y-1 text-sm text-gray-400">
                            <p>{booking.location}</p>
                            <p>{new Date(booking.date).toLocaleDateString()}</p>
                            <p>{booking.time}</p>
                            <p>Seats: {booking.seats.join(', ')}</p>
                          </div>
                          <div className="mt-3 pt-3 border-t border-gray-700">
                            <p className="text-white font-medium">₹{booking.totalPrice}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'watchlist' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">My Watchlist</h2>
              {watchlist.length === 0 ? (
                <div className="text-center py-16">
                  <Bookmark className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">Your watchlist is empty</h3>
                  <p className="text-gray-400 mb-6">Add movies and shows you want to watch later!</p>
                  <Link
                    to="/"
                    className="bg-red-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
                  >
                    Discover Content
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                  {watchlist.map((content) => (
                    <Link
                      key={content.id}
                      to={`/details/${content.id}`}
                      className="group"
                    >
                      <div className="relative">
                        <img
                          src={content.poster}
                          alt={content.title}
                          className="w-full h-72 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <h3 className="text-white font-medium text-sm">{content.title}</h3>
                          <p className="text-gray-300 text-xs">{content.genre.join(', ')}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-6">Settings</h2>
              <div className="bg-gray-800 rounded-lg p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-medium text-white mb-4">Account Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                      <input
                        type="text"
                        value={user.name}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                        readOnly
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                      <input
                        type="email"
                        value={user.email}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                        readOnly
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-700 pt-6">
                  <button
                    onClick={logout}
                    className="flex items-center space-x-2 text-red-400 hover:text-red-300 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;