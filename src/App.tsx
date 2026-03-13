import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CineStreamProvider } from './context/CineStreamContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Series from './pages/Series';
import Anime from './pages/Anime';
import Kdramas from './pages/Kdramas';
import Details from './pages/Details';
import Booking from './pages/Booking';
import Profile from './pages/Profile';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import Footer from './components/Footer';

function App() {
  return (
    <CineStreamProvider>
      <Router>
        <div className="min-h-screen bg-gray-900 text-white">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/series" element={<Series />} />
              <Route path="/anime" element={<Anime />} />
              <Route path="/kdramas" element={<Kdramas />} />
              <Route path="/details/:id" element={<Details />} />
              <Route path="/book/:id" element={<Booking />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CineStreamProvider>
  );
}

export default App;