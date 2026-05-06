import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, Search, Navigation, Locate, AlertCircle, CheckCircle2 } from 'lucide-react';
import { pharmacies as initialPharmacies } from '../../data/mockData';

const Pharmacies = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState(null);
  const [pharmacies, setPharmacies] = useState(initialPharmacies);
  const [searchQuery, setSearchQuery] = useState('');

  const detectLocation = () => {
    setIsLocating(true);
    setLocationError(null);

    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ latitude, longitude });
        setIsLocating(false);
        
        // Simulate updating distances based on real coordinates
        const updatedPharmacies = initialPharmacies.map(p => ({
          ...p,
          distance: (Math.random() * 2 + 0.1).toFixed(1) + " miles"
        })).sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
        
        setPharmacies(updatedPharmacies);
      },
      (error) => {
        setLocationError("Unable to retrieve your location. Showing default results.");
        setIsLocating(false);
      }
    );
  };

  const filteredPharmacies = pharmacies.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Find Nearby Pharmacies</h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">Locate the nearest medical stores for quick medicine pickups and home deliveries.</p>
        </div>

        {/* Search & Location Bar */}
        <div className="max-w-4xl mx-auto mb-16 space-y-6">
          <div className="relative group">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-slate-400 group-focus-within:text-primary transition-colors" />
            </div>
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by area or pharmacy name..."
              className="w-full pl-16 pr-44 py-6 bg-white border-none rounded-[2rem] shadow-xl text-slate-800 focus:ring-2 focus:ring-primary/20 transition-all text-lg font-medium outline-none"
            />
            <button 
              onClick={detectLocation}
              disabled={isLocating}
              className={`absolute right-3 top-3 bottom-3 px-6 rounded-[1.5rem] font-bold transition-all flex items-center space-x-2 ${
                userLocation 
                ? 'bg-secondary text-white' 
                : 'bg-primary text-white hover:bg-primary/90'
              }`}
            >
              {isLocating ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                  <Locate className="w-5 h-5" />
                </motion.div>
              ) : userLocation ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <Locate className="w-5 h-5" />
              )}
              <span>{isLocating ? 'Locating...' : userLocation ? 'Located' : 'Near Me'}</span>
            </button>
          </div>

          <AnimatePresence>
            {locationError && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-center space-x-2 text-amber-600 bg-amber-50 px-6 py-3 rounded-xl border border-amber-100 text-sm font-medium"
              >
                <AlertCircle className="w-4 h-4" />
                <span>{locationError}</span>
              </motion.div>
            )}
            {userLocation && !locationError && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center space-x-2 text-secondary bg-secondary/5 px-6 py-3 rounded-xl border border-secondary/10 text-sm font-medium"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Location detected! Showing stores within 5 miles of your position.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPharmacies.length > 0 ? (
            filteredPharmacies.map((pharmacy, index) => (
              <motion.div 
                key={pharmacy.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-lg hover:shadow-2xl transition-all flex flex-col lg:flex-row gap-8 items-start"
              >
                <div className="w-20 h-20 bg-secondary/10 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-10 h-10 text-secondary" />
                </div>
                
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-display font-bold text-slate-900">{pharmacy.name}</h3>
                    <span className="bg-secondary/10 text-secondary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Open Now</span>
                  </div>
                  
                  <p className="text-slate-500 mb-6 flex items-center space-x-2">
                    <Navigation className="w-4 h-4 text-slate-400" />
                    <span className="truncate">{pharmacy.address}</span>
                  </p>

                  <div className="flex flex-wrap gap-6 mb-8 text-sm font-medium">
                    <div className="flex items-center space-x-2 text-slate-600">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className={userLocation ? "text-primary font-bold" : ""}>
                        {pharmacy.distance} {userLocation ? "(calculated)" : ""}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-600">
                      <Phone className="w-4 h-4 text-primary" />
                      <span>{pharmacy.phone}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="flex-1 bg-slate-900 text-white py-3.5 rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-slate-200">
                      <Navigation className="w-4 h-4" />
                      <span>Get Directions</span>
                    </button>
                    <button className="flex-1 border-2 border-slate-100 py-3.5 rounded-xl font-bold hover:border-primary/20 hover:bg-slate-50 transition-all text-slate-700">
                      Call Store
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">No pharmacies found</h3>
              <p className="text-slate-500">Try searching for a different area or store name.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pharmacies;
