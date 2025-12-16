import React, { useState } from 'react';
import { Users, Star, Calendar, MessageCircle, Video, Filter, Search, MapPin, Clock, CheckCircle } from 'lucide-react';

interface Therapist {
  id: number;
  name: string;
  title: string;
  specializations: string[];
  rating: number;
  reviews: number;
  experience: number;
  image: string;
  availability: string;
  nextAvailable: string;
  sessionPrice: number;
  approach: string;
  bio: string;
}

const TherapistMatching: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const therapists: Therapist[] = [
    {
      id: 1,
      name: 'Dr. Sarah Chen',
      title: 'Clinical Psychologist',
      specializations: ['Anxiety', 'Depression', 'Trauma'],
      rating: 4.9,
      reviews: 234,
      experience: 12,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909426994_797feaa2.png',
      availability: 'Available Today',
      nextAvailable: 'Today, 3:00 PM',
      sessionPrice: 150,
      approach: 'CBT, EMDR',
      bio: 'Specializing in anxiety disorders and trauma recovery with a compassionate, evidence-based approach.',
    },
    {
      id: 2,
      name: 'Dr. Michael Ross',
      title: 'Psychiatrist',
      specializations: ['PTSD', 'Bipolar', 'Medication'],
      rating: 4.8,
      reviews: 189,
      experience: 15,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909433431_ea22fd3a.png',
      availability: 'Available Tomorrow',
      nextAvailable: 'Tomorrow, 10:00 AM',
      sessionPrice: 200,
      approach: 'Integrative Psychiatry',
      bio: 'Board-certified psychiatrist combining medication management with therapeutic techniques.',
    },
    {
      id: 3,
      name: 'Emma Williams',
      title: 'Licensed Therapist',
      specializations: ['Relationships', 'Self-Esteem', 'Stress'],
      rating: 4.9,
      reviews: 312,
      experience: 8,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909429041_0fb5fd4f.png',
      availability: 'Available Today',
      nextAvailable: 'Today, 5:00 PM',
      sessionPrice: 120,
      approach: 'Person-Centered, ACT',
      bio: 'Creating a safe space for personal growth and relationship healing.',
    },
    {
      id: 4,
      name: 'Dr. James Park',
      title: 'Clinical Psychologist',
      specializations: ['OCD', 'Phobias', 'Anxiety'],
      rating: 4.7,
      reviews: 156,
      experience: 10,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909424984_6637c16f.jpg',
      availability: 'Available This Week',
      nextAvailable: 'Wed, 2:00 PM',
      sessionPrice: 140,
      approach: 'ERP, CBT',
      bio: 'Expert in exposure therapy and cognitive behavioral interventions for anxiety disorders.',
    },
    {
      id: 5,
      name: 'Dr. Lisa Thompson',
      title: 'Trauma Specialist',
      specializations: ['Trauma', 'PTSD', 'Grief'],
      rating: 4.9,
      reviews: 278,
      experience: 18,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909426623_b1f9f83e.jpg',
      availability: 'Available Tomorrow',
      nextAvailable: 'Tomorrow, 1:00 PM',
      sessionPrice: 175,
      approach: 'EMDR, Somatic',
      bio: 'Dedicated to helping survivors heal from trauma with gentle, effective methods.',
    },
    {
      id: 6,
      name: 'Dr. David Kim',
      title: 'Addiction Counselor',
      specializations: ['Addiction', 'Recovery', 'Family'],
      rating: 4.8,
      reviews: 145,
      experience: 14,
      image: 'https://d64gsuwffb70l.cloudfront.net/6941a339e30032df760b07f9_1765909436760_44a6b3c9.png',
      availability: 'Available Today',
      nextAvailable: 'Today, 4:00 PM',
      sessionPrice: 130,
      approach: 'Motivational Interviewing',
      bio: 'Supporting individuals and families through the recovery journey with empathy and expertise.',
    },
  ];

  const specializations = ['All', 'Anxiety', 'Depression', 'Trauma', 'PTSD', 'Relationships', 'Stress', 'OCD', 'Addiction'];

  const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

  const filteredTherapists = therapists.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.specializations.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSpec = selectedSpecialization === 'All' || 
                       t.specializations.includes(selectedSpecialization);
    return matchesSearch && matchesSpec;
  });

  const openBooking = (therapist: Therapist) => {
    setSelectedTherapist(therapist);
    setShowBookingModal(true);
    setBookingStep(1);
    setSelectedDate('');
    setSelectedTime('');
  };

  const handleBooking = () => {
    if (bookingStep < 3) {
      setBookingStep(bookingStep + 1);
    } else {
      // Complete booking
      setShowBookingModal(false);
      setBookingStep(1);
    }
  };

  const getNextDays = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        date: date.toISOString().split('T')[0],
        day: date.toLocaleDateString('en-US', { weekday: 'short' }),
        num: date.getDate(),
      });
    }
    return days;
  };

  return (
    <section className="py-16 bg-gradient-to-b from-white to-blue-50/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full mb-4">
            <Users className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Find Professional Help</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Connect with Licensed Therapists
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Match with qualified mental health professionals who understand your unique needs.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or specialization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
            <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
            {specializations.slice(0, 6).map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialization(spec)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  selectedSpecialization === spec
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

        {/* Therapist Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTherapists.map((therapist) => (
            <div
              key={therapist.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={therapist.image}
                    alt={therapist.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{therapist.name}</h3>
                    <p className="text-sm text-gray-500">{therapist.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">{therapist.rating}</span>
                      </div>
                      <span className="text-xs text-gray-400">({therapist.reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                {/* Specializations */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {therapist.specializations.map((spec) => (
                    <span
                      key={spec}
                      className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Bio */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">{therapist.bio}</p>

                {/* Details */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{therapist.experience} yrs exp</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>Online</span>
                  </div>
                  <span className="font-semibold text-gray-800">${therapist.sessionPrice}/session</span>
                </div>

                {/* Availability */}
                <div className="flex items-center gap-2 p-3 bg-green-50 rounded-xl mb-4">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="text-sm text-green-700 font-medium">{therapist.nextAvailable}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => openBooking(therapist)}
                    className="flex-1 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Session
                  </button>
                  <button className="p-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-gray-200 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Modal */}
        {showBookingModal && selectedTherapist && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                {/* Modal Header */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-800">
                    {bookingStep === 3 ? 'Booking Confirmed!' : `Book with ${selectedTherapist.name}`}
                  </h3>
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <span className="text-2xl text-gray-400">&times;</span>
                  </button>
                </div>

                {/* Progress Steps */}
                <div className="flex items-center gap-2 mb-8">
                  {[1, 2, 3].map((step) => (
                    <div key={step} className="flex-1">
                      <div
                        className={`h-2 rounded-full transition-colors ${
                          step <= bookingStep ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      />
                    </div>
                  ))}
                </div>

                {/* Step 1: Select Date */}
                {bookingStep === 1 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-4">Select a Date</h4>
                    <div className="grid grid-cols-7 gap-2 mb-6">
                      {getNextDays().map((day) => (
                        <button
                          key={day.date}
                          onClick={() => setSelectedDate(day.date)}
                          className={`p-3 rounded-xl text-center transition-all ${
                            selectedDate === day.date
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          <p className="text-xs">{day.day}</p>
                          <p className="font-semibold">{day.num}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Select Time */}
                {bookingStep === 2 && (
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-4">Select a Time</h4>
                    <div className="grid grid-cols-4 gap-2 mb-6">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`p-3 rounded-xl text-sm font-medium transition-all ${
                            selectedTime === time
                              ? 'bg-blue-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                      <Video className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-gray-800">Video Session</p>
                        <p className="text-sm text-gray-500">50 minutes • ${selectedTherapist.sessionPrice}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Confirmation */}
                {bookingStep === 3 && (
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <p className="text-gray-600 mb-6">
                      Your session with {selectedTherapist.name} is confirmed for{' '}
                      <span className="font-semibold">{selectedDate}</span> at{' '}
                      <span className="font-semibold">{selectedTime}</span>.
                    </p>
                    <p className="text-sm text-gray-500">
                      You'll receive a confirmation email with the video call link.
                    </p>
                  </div>
                )}

                {/* Action Button */}
                <button
                  onClick={handleBooking}
                  disabled={(bookingStep === 1 && !selectedDate) || (bookingStep === 2 && !selectedTime)}
                  className={`w-full py-4 rounded-xl font-semibold transition-all mt-6 ${
                    (bookingStep === 1 && !selectedDate) || (bookingStep === 2 && !selectedTime)
                      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {bookingStep === 1 ? 'Continue' : bookingStep === 2 ? 'Confirm Booking' : 'Done'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TherapistMatching;
