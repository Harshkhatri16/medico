import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, MapPin, Clock, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-8 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                <span>Trusted Healthcare at Home</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-bold text-slate-900 leading-[1.1] mb-8">
                Your Health, <br />
                <span className="text-primary">Our Priority,</span> <br />
                At Your Home.
              </h1>
              <p className="text-xl text-slate-500 mb-10 leading-relaxed max-w-xl">
                Experience world-class healthcare without leaving your doorstep. Book certified nurses and find reliable pharmacies in minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/book-nurse" className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center space-x-2 shadow-xl shadow-primary/20">
                  <span>Book a Nurse</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/pharmacies" className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:border-primary/30 hover:bg-slate-50 transition-all flex items-center justify-center">
                  Find Pharmacies
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800&h=800" 
                  alt="Medical care at home" 
                  className="w-full object-cover"
                />
              </div>
              {/* Floating cards */}
              <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 z-20 max-w-[200px]">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-2 bg-secondary/10 rounded-lg">
                    <Clock className="w-5 h-5 text-secondary" />
                  </div>
                  <span className="text-sm font-bold text-slate-800">24/7 Support</span>
                </div>
                <p className="text-xs text-slate-500">Certified care providers available round the clock.</p>
              </div>
              <div className="absolute top-10 -right-10 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 z-20 max-w-[200px]">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <MapPin className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-sm font-bold text-slate-800">Quick Pickup</span>
                </div>
                <p className="text-xs text-slate-500">Find nearest pharmacies with instant medicine delivery.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Registered Nurses', value: '500+' },
              { label: 'Pharmacies Linked', value: '1,200+' },
              { label: 'Happy Families', value: '10k+' },
              { label: 'Cities Covered', value: '50+' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <h3 className="text-4xl font-display font-bold text-slate-900 mb-2">{stat.value}</h3>
                <p className="text-slate-500 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-display font-bold text-slate-900 mb-6">Our Medical Services</h2>
            <p className="text-xl text-slate-500 max-w-2xl mx-auto">
              Choose from a wide range of home medical services tailored to your needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">Nurse Home Visits</h3>
              <p className="text-slate-500 mb-8 leading-relaxed">Certified professionals for post-op care, elderly assistance, and daily medical needs.</p>
              <Link to="/book-nurse" className="text-primary font-bold flex items-center space-x-2 group/btn">
                <span>Book Now</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="group p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">Pharmacy Finder</h3>
              <p className="text-slate-500 mb-8 leading-relaxed">Instantly locate open pharmacies nearby and get medicines delivered at your home.</p>
              <Link to="/pharmacies" className="text-secondary font-bold flex items-center space-x-2 group/btn">
                <span>Find Store</span>
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="group p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 opacity-75">
              <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                <Search className="w-8 h-8" />
              </div>
              <div className="inline-block bg-accent/10 text-accent text-[10px] font-bold px-2 py-1 rounded-md mb-2">COMING SOON</div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">Doctor Consult</h3>
              <p className="text-slate-500 mb-8 leading-relaxed">Schedule virtual or physical appointments with top specialists in your city.</p>
              <span className="text-slate-400 font-bold flex items-center space-x-2">
                <span>View Details</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
