import React from 'react';
import { Stethoscope, Globe, MessageSquare, Heart, Mail, Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Provider Banner in Footer */}
        <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 mb-20 flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            <div className="w-20 h-20 bg-primary rounded-3xl flex items-center justify-center rotate-12 shadow-2xl shadow-primary/20">
              <ShieldCheck className="w-10 h-10 text-white" />
            </div>
            <div>
              <h3 className="text-3xl font-display font-bold text-white mb-2">Are you a healthcare professional?</h3>
              <p className="text-slate-400 text-lg max-w-lg">Join Medico to grow your practice and provide care to patients at home.</p>
            </div>
          </div>
          <Link to="/provider/register" className="relative z-10 bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all flex items-center space-x-3 shadow-xl">
            <span>Join as Provider</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <Stethoscope className="w-8 h-8 text-primary" />
              <span className="text-2xl font-display font-bold text-slate-800">Medico</span>
            </Link>
            <p className="text-slate-500 mb-6 leading-relaxed">
              Making quality healthcare accessible from the comfort of your home. Your health is our priority.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white rounded-full border border-slate-200 text-slate-400 hover:text-primary transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full border border-slate-200 text-slate-400 hover:text-primary transition-colors">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white rounded-full border border-slate-200 text-slate-400 hover:text-primary transition-colors">
                <Heart className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-slate-800 mb-6 text-sm uppercase tracking-widest">Services</h4>
            <ul className="space-y-4">
              <li><Link to="/book-nurse" className="text-slate-500 hover:text-primary transition-colors font-medium">Home Nursing</Link></li>
              <li><Link to="/pharmacies" className="text-slate-500 hover:text-primary transition-colors font-medium">Pharmacy Finder</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-primary transition-colors font-medium">Elderly Care</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-primary transition-colors font-medium">Doctor Consult</Link></li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-display font-bold text-slate-800 mb-6 text-sm uppercase tracking-widest">Platform</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-slate-500 hover:text-primary transition-colors font-medium">About Us</Link></li>
              <li><Link to="/careers" className="text-slate-500 hover:text-primary transition-colors font-medium">Careers</Link></li>
              <li><Link to="/contact" className="text-slate-500 hover:text-primary transition-colors font-medium">Contact Us</Link></li>
              <li><Link to="/help" className="text-slate-500 hover:text-primary transition-colors font-medium">Help Center</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-slate-800 mb-6 text-sm uppercase tracking-widest">Support</h4>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-slate-500 font-medium">
                <Mail className="w-5 h-5 text-primary" />
                <span>support@medico.com</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-500 font-medium">
                <Phone className="w-5 h-5 text-primary" />
                <span>+1 (555) 000-1234</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-400 text-sm mb-4 md:mb-0 font-medium">
            © 2026 Medico. Built for better healthcare.
          </p>
          <div className="flex space-x-8 text-sm">
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors font-medium">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors font-medium">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
