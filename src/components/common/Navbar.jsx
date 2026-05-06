import React from 'react';
import { Stethoscope, User, Menu, X, LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = ({ isLoggedIn, userRole, onLogout }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [showProfileMenu, setShowProfileMenu] = React.useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
              <Stethoscope className="w-8 h-8 text-primary" />
            </div>
            <span className="text-2xl font-display font-bold text-slate-800 tracking-tight">
              Medico
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/book-nurse" className="text-slate-600 hover:text-primary font-medium transition-colors">Home Nursing</Link>
            <Link to="/pharmacies" className="text-slate-600 hover:text-primary font-medium transition-colors">Pharmacies</Link>
            
            {isLoggedIn ? (
              <div className="relative">
                <button 
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center space-x-3 bg-slate-50 border border-slate-100 pl-2 pr-4 py-1.5 rounded-full hover:bg-slate-100 transition-all"
                >
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {localStorage.getItem('userName')?.charAt(0) || 'U'}
                  </div>
                  <span className="text-slate-700 font-semibold text-sm">My Account</span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} />
                </button>

                {showProfileMenu && (
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 animate-in fade-in zoom-in-95 duration-200">
                    <div className="px-4 py-3 border-b border-slate-50 mb-1">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Signed in as</p>
                      <p className="text-sm font-bold text-slate-800 truncate">{localStorage.getItem('userName')}</p>
                    </div>
                    <Link to="/dashboard" className="flex items-center space-x-3 px-4 py-2.5 text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                      <LayoutDashboard className="w-4 h-4" />
                      <span className="text-sm font-medium">Dashboard</span>
                    </Link>
                    <button 
                      onClick={onLogout}
                      className="w-full flex items-center space-x-3 px-4 py-2.5 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm font-bold">Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="flex items-center space-x-2 bg-slate-900 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
                <User className="w-4 h-4" />
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/book-nurse" className="block px-3 py-2 text-slate-600 hover:text-primary font-medium">Home Nursing</Link>
            <Link to="/pharmacies" className="block px-3 py-2 text-slate-600 hover:text-primary font-medium">Pharmacies</Link>
            {isLoggedIn ? (
              <>
                <Link to="/dashboard" className="block px-3 py-2 text-slate-600 font-medium">Dashboard</Link>
                <button onClick={onLogout} className="block w-full text-left px-3 py-2 text-rose-500 font-bold">Logout</button>
              </>
            ) : (
              <Link to="/login" className="block px-3 py-2 text-slate-900 font-semibold">Login</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
