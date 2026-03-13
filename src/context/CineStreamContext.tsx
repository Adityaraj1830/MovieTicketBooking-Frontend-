import React, { createContext, useContext, useState, useEffect } from 'react';
import { Content, Booking, User } from '../types/cinestream';

interface CineStreamContextType {
  user: User | null;
  watchlist: Content[];
  bookings: Booking[];
  darkMode: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  register: (email: string, password: string, name: string) => void;
  addToWatchlist: (content: Content) => void;
  removeFromWatchlist: (contentId: string) => void;
  addBooking: (booking: Booking) => void;
  toggleDarkMode: () => void;
}

const CineStreamContext = createContext<CineStreamContextType | undefined>(undefined);

export const useCineStream = () => {
  const context = useContext(CineStreamContext);
  if (!context) {
    throw new Error('useCineStream must be used within a CineStreamProvider');
  }
  return context;
};

export const CineStreamProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cinestream_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [watchlist, setWatchlist] = useState<Content[]>(() => {
    const saved = localStorage.getItem('cinestream_watchlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('cinestream_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    localStorage.setItem('cinestream_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('cinestream_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem('cinestream_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const login = (email: string, password: string) => {
    // Mock login
    const mockUser: User = {
      id: '1',
      name: 'John Doe',
      email,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2'
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cinestream_user');
  };

  const register = (email: string, password: string, name: string) => {
    // Mock registration
    const mockUser: User = {
      id: Date.now().toString(),
      name,
      email,
      avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2'
    };
    setUser(mockUser);
  };

  const addToWatchlist = (content: Content) => {
    setWatchlist(prev => {
      if (prev.find(item => item.id === content.id)) return prev;
      return [...prev, content];
    });
  };

  const removeFromWatchlist = (contentId: string) => {
    setWatchlist(prev => prev.filter(item => item.id !== contentId));
  };

  const addBooking = (booking: Booking) => {
    setBookings(prev => [...prev, booking]);
  };

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  return (
    <CineStreamContext.Provider value={{
      user,
      watchlist,
      bookings,
      darkMode,
      login,
      logout,
      register,
      addToWatchlist,
      removeFromWatchlist,
      addBooking,
      toggleDarkMode
    }}>
      {children}
    </CineStreamContext.Provider>
  );
};