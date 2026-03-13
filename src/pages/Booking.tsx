import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Clock, Users, CreditCard } from 'lucide-react';
import { getContentById } from '../data/content';
import { useCineStream } from '../context/CineStreamContext';
import { Seat } from '../types/cinestream';

const Booking: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addBooking } = useCineStream();
  
  const [step, setStep] = useState(1);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [isBookingComplete, setIsBookingComplete] = useState(false);

  const content = id ? getContentById(id) : null;

  const locations = [
    'PVR Cinemas - Phoenix Mall',
    'INOX - Forum Mall',
    'Cinepolis - Nexus Mall',
    'PVR Cinemas - Select City Walk'
  ];

  const dates = [
    '2025-01-10',
    '2025-01-11',
    '2025-01-12',
    '2025-01-13'
  ];

  const times = [
    '10:00 AM',
    '1:30 PM',
    '5:00 PM',
    '8:30 PM'
  ];

  // Generate seat layout
  const generateSeats = (): Seat[] => {
    const seats: Seat[] = [];
    const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    
    rows.forEach(row => {
      for (let i = 1; i <= 12; i++) {
        seats.push({
          id: `${row}${i}`,
          row,
          number: i,
          isAvailable: Math.random() > 0.3, // 70% seats available
          price: row <= 'C' ? 200 : row <= 'F' ? 150 : 100
        });
      }
    });
    
    return seats;
  };

  const seats = generateSeats();

  const handleSeatClick = (seatId: string) => {
    const seat = seats.find(s => s.id === seatId);
    if (!seat?.isAvailable) return;

    setSelectedSeats(prev => 
      prev.includes(seatId) 
        ? prev.filter(id => id !== seatId)
        : [...prev, seatId]
    );
  };

  const calculateTotal = () => {
    return selectedSeats.reduce((total, seatId) => {
      const seat = seats.find(s => s.id === seatId);
      return total + (seat?.price || 0);
    }, 0);
  };

  const handleBooking = () => {
    if (!content) return;

    const booking = {
      id: Date.now().toString(),
      contentId: content.id,
      contentTitle: content.title,
      contentPoster: content.poster,
      location: selectedLocation,
      date: selectedDate,
      time: selectedTime,
      seats: selectedSeats,
      totalPrice: calculateTotal(),
      createdAt: new Date()
    };

    addBooking(booking);
    setIsBookingComplete(true);
  };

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

  if (isBookingComplete) {
    return (
      <div className="min-h-screen bg-gray-900 pt-20 flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">Booking Confirmed!</h1>
          <p className="text-gray-400 mb-8">
            Your tickets for {content.title} have been booked successfully.
          </p>
          <div className="space-y-4">
            <Link
              to="/profile"
              className="block w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              View My Bookings
            </Link>
            <Link
              to="/"
              className="block w-full bg-gray-800 text-white py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <Link
            to={`/details/${content.id}`}
            className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-white">{content.title}</h1>
            <p className="text-gray-400">Book your tickets</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center space-x-4">
            {[1, 2, 3, 4].map((stepNumber) => (
              <React.Fragment key={stepNumber}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${
                  step >= stepNumber 
                    ? 'bg-red-600 text-white' 
                    : 'bg-gray-800 text-gray-400'
                }`}>
                  {stepNumber}
                </div>
                {stepNumber < 4 && (
                  <div className={`w-16 h-1 ${
                    step > stepNumber ? 'bg-red-600' : 'bg-gray-800'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Step 1: Select Location */}
            {step === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
                  <MapPin className="w-6 h-6" />
                  <span>Select Cinema</span>
                </h2>
                <div className="space-y-4">
                  {locations.map((location) => (
                    <button
                      key={location}
                      onClick={() => setSelectedLocation(location)}
                      className={`w-full p-4 rounded-lg border-2 transition-colors text-left ${
                        selectedLocation === location
                          ? 'border-red-600 bg-red-600/10'
                          : 'border-gray-700 hover:border-gray-600'
                      }`}
                    >
                      <h3 className="text-white font-medium">{location}</h3>
                      <p className="text-gray-400 text-sm">2.5 km away</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Select Date & Time */}
            {step === 2 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
                  <Calendar className="w-6 h-6" />
                  <span>Select Date & Time</span>
                </h2>
                
                <div className="mb-8">
                  <h3 className="text-lg font-medium text-white mb-4">Select Date</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {dates.map((date) => (
                      <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`p-4 rounded-lg border-2 transition-colors ${
                          selectedDate === date
                            ? 'border-red-600 bg-red-600/10'
                            : 'border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        <div className="text-white font-medium">
                          {new Date(date).toLocaleDateString('en-US', { 
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedDate && (
                  <div>
                    <h3 className="text-lg font-medium text-white mb-4">Select Time</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {times.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`p-4 rounded-lg border-2 transition-colors ${
                            selectedTime === time
                              ? 'border-red-600 bg-red-600/10'
                              : 'border-gray-700 hover:border-gray-600'
                          }`}
                        >
                          <div className="text-white font-medium">{time}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Select Seats */}
            {step === 3 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
                  <Users className="w-6 h-6" />
                  <span>Select Seats</span>
                </h2>

                {/* Screen */}
                <div className="mb-8">
                  <div className="bg-gray-700 h-2 rounded-full mb-2"></div>
                  <p className="text-center text-gray-400 text-sm">SCREEN</p>
                </div>

                {/* Seat Map */}
                <div className="space-y-2 mb-8">
                  {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((row) => (
                    <div key={row} className="flex items-center space-x-2">
                      <span className="text-gray-400 w-4 text-center font-medium">{row}</span>
                      <div className="flex space-x-1">
                        {seats.filter(seat => seat.row === row).map((seat) => (
                          <button
                            key={seat.id}
                            onClick={() => handleSeatClick(seat.id)}
                            disabled={!seat.isAvailable}
                            className={`w-8 h-8 rounded-t-lg text-xs font-medium transition-colors ${
                              !seat.isAvailable
                                ? 'bg-gray-600 cursor-not-allowed'
                                : selectedSeats.includes(seat.id)
                                ? 'bg-red-600 text-white'
                                : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
                            }`}
                          >
                            {seat.number}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="flex items-center justify-center space-x-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-800 rounded-t"></div>
                    <span className="text-gray-400">Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-600 rounded-t"></div>
                    <span className="text-gray-400">Selected</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-gray-600 rounded-t"></div>
                    <span className="text-gray-400">Occupied</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Payment */}
            {step === 4 && (
              <div>
                <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
                  <CreditCard className="w-6 h-6" />
                  <span>Payment</span>
                </h2>

                <div className="bg-gray-800 rounded-lg p-6">
                  <h3 className="text-lg font-medium text-white mb-4">Payment Methods</h3>
                  <div className="space-y-4">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input type="radio" name="payment" className="text-red-600" defaultChecked />
                      <span className="text-white">Credit/Debit Card</span>
                    </label>
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input type="radio" name="payment" className="text-red-600" />
                      <span className="text-white">UPI</span>
                    </label>
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input type="radio" name="payment" className="text-red-600" />
                      <span className="text-white">Net Banking</span>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-lg p-6 sticky top-24">
              <h3 className="text-lg font-bold text-white mb-4">Booking Summary</h3>
              
              <div className="flex space-x-4 mb-6">
                <img
                  src={content.poster}
                  alt={content.title}
                  className="w-16 h-24 object-cover rounded"
                />
                <div>
                  <h4 className="text-white font-medium">{content.title}</h4>
                  <p className="text-gray-400 text-sm">{content.genre.join(', ')}</p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {selectedLocation && (
                  <div>
                    <span className="text-gray-400">Cinema: </span>
                    <span className="text-white">{selectedLocation}</span>
                  </div>
                )}
                {selectedDate && (
                  <div>
                    <span className="text-gray-400">Date: </span>
                    <span className="text-white">
                      {new Date(selectedDate).toLocaleDateString()}
                    </span>
                  </div>
                )}
                {selectedTime && (
                  <div>
                    <span className="text-gray-400">Time: </span>
                    <span className="text-white">{selectedTime}</span>
                  </div>
                )}
                {selectedSeats.length > 0 && (
                  <div>
                    <span className="text-gray-400">Seats: </span>
                    <span className="text-white">{selectedSeats.join(', ')}</span>
                  </div>
                )}
              </div>

              {selectedSeats.length > 0 && (
                <div className="border-t border-gray-700 pt-4 mb-6">
                  <div className="flex justify-between text-white font-bold text-lg">
                    <span>Total:</span>
                    <span>₹{calculateTotal()}</span>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {step < 4 && (
                  <button
                    onClick={() => setStep(step + 1)}
                    disabled={
                      (step === 1 && !selectedLocation) ||
                      (step === 2 && (!selectedDate || !selectedTime)) ||
                      (step === 3 && selectedSeats.length === 0)
                    }
                    className="w-full bg-red-600 text-white py-3 rounded-lg font-medium hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Continue
                  </button>
                )}

                {step === 4 && (
                  <button
                    onClick={handleBooking}
                    className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
                  >
                    Confirm Booking
                  </button>
                )}

                {step > 1 && (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="w-full bg-gray-700 text-white py-3 rounded-lg font-medium hover:bg-gray-600 transition-colors"
                  >
                    Back
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;