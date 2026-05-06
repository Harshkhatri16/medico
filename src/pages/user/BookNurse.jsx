import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Star, ShieldCheck, Clock, Calendar, CheckCircle2, X, ArrowRight, Home as HomeIcon, MapPin } from 'lucide-react';
import { nurses } from '../../data/mockData';

const BookNurse = ({ isLoggedIn }) => {
  const navigate = useNavigate();
  const [selectedNurse, setSelectedNurse] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleBooking = (nurse) => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    setSelectedNurse(nurse);
    setBookingStep(1);
  };

  const closePortal = () => {
    setSelectedNurse(null);
    setBookingStep(1);
    setIsSuccess(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Book a Certified Nurse</h1>
            <p className="text-lg text-slate-500">Qualified medical professionals for your home care needs.</p>
          </div>
          <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm">
            <button className="px-6 py-2 bg-primary text-white rounded-xl font-bold transition-all shadow-lg shadow-primary/20">Available Now</button>
            <button className="px-6 py-2 text-slate-500 hover:text-slate-900 font-bold transition-all">Top Rated</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {nurses.map((nurse, index) => (
            <motion.div 
              key={nurse.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className="relative h-64 overflow-hidden">
                <img src={nurse.image} alt={nurse.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center space-x-1 shadow-lg">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-sm font-bold text-slate-800">{nurse.rating}</span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-1">{nurse.name}</h3>
                    <p className="text-primary font-semibold">{nurse.specialty}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-900">{nurse.price}</p>
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Per Hour</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center space-x-2 text-slate-500 text-sm">
                    <ShieldCheck className="w-4 h-4 text-secondary" />
                    <span>{nurse.experience} Exp.</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-500 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-secondary" />
                    <span>Verified</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button 
                    onClick={() => handleBooking(nurse)}
                    className="flex-1 bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/10"
                  >
                    Book Visit
                  </button>
                  <button className="px-4 py-4 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition-all border border-slate-200">
                    <Calendar className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {selectedNurse && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePortal}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden"
            >
              <button 
                onClick={closePortal}
                className="absolute top-8 right-8 p-2 bg-slate-100 rounded-full text-slate-500 hover:bg-slate-200 transition-all z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {isSuccess ? (
                <div className="p-12 text-center">
                  <div className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                    <CheckCircle2 className="w-12 h-12 text-secondary" />
                  </div>
                  <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Visit Requested!</h2>
                  <p className="text-slate-500 mb-10 text-lg leading-relaxed">
                    Your request for <strong>{selectedNurse.name}</strong> has been sent. The provider will contact you shortly to confirm the visit.
                  </p>
                  <button 
                    onClick={closePortal}
                    className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all"
                  >
                    Return to Listings
                  </button>
                </div>
              ) : (
                <div className="p-10 lg:p-14">
                  <div className="flex items-center space-x-6 mb-10">
                    <img src={selectedNurse.image} alt="" className="w-20 h-20 rounded-2xl object-cover" />
                    <div>
                      <h2 className="text-2xl font-display font-bold text-slate-900">Booking {selectedNurse.name}</h2>
                      <p className="text-primary font-semibold">{selectedNurse.specialty}</p>
                    </div>
                  </div>

                  {bookingStep === 1 ? (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-slate-700 ml-1">Visit Address</label>
                        <div className="relative">
                          <MapPin className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                          <textarea 
                            className="w-full pl-12 pr-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400 font-medium h-24 resize-none outline-none" 
                            placeholder="Enter your full home address..."
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 ml-1">Date</label>
                          <input type="date" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 font-medium outline-none" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-bold text-slate-700 ml-1">Time Slot</label>
                          <select className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 font-medium outline-none appearance-none">
                            <option>Morning (8am - 12pm)</option>
                            <option>Afternoon (12pm - 4pm)</option>
                            <option>Evening (4pm - 8pm)</option>
                          </select>
                        </div>
                      </div>
                      <button 
                        onClick={() => setBookingStep(2)}
                        className="w-full bg-primary text-white py-5 rounded-[1.5rem] font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center space-x-2 shadow-xl shadow-primary/20"
                      >
                        <span>Continue</span>
                        <ArrowRight className="w-5 h-5" />
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
                      <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
                        <div className="flex justify-between text-slate-600">
                          <span>Hourly Rate</span>
                          <span className="font-bold text-slate-900">{selectedNurse.price}</span>
                        </div>
                        <div className="flex justify-between text-slate-600">
                          <span>Service Fee</span>
                          <span className="font-bold text-slate-900">$5.00</span>
                        </div>
                        <div className="pt-4 border-t border-slate-200 flex justify-between text-lg">
                          <span className="font-bold text-slate-900">Estimated Total</span>
                          <span className="font-bold text-primary">${(parseInt(selectedNurse.price.slice(1)) + 5).toFixed(2)}</span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <button 
                          onClick={() => setIsSuccess(true)}
                          className="w-full bg-primary text-white py-5 rounded-[1.5rem] font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center space-x-2 shadow-xl shadow-primary/20"
                        >
                          <span>Confirm Booking</span>
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => setBookingStep(1)}
                          className="w-full text-slate-400 font-bold hover:text-slate-600 transition-all"
                        >
                          Back to Details
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default BookNurse;
