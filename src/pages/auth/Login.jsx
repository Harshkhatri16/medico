import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Mail, Lock, ArrowRight, ShieldCheck, UserCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [role, setRole] = useState('patient');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userRole', role);
    localStorage.setItem('userName', 'Alex Johnson');
    
    // Redirect to home or dashboard
    window.dispatchEvent(new Event('storage')); // Trigger update for other components
    navigate('/');
    window.location.reload(); // Simple way to refresh the entire app state for this demo
  };

  return (
    <div className="min-h-screen flex items-stretch bg-white">
      {/* Left Side: Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-24 bg-white">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="flex items-center space-x-2 mb-12">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Stethoscope className="w-8 h-8 text-primary" />
            </div>
            <span className="text-2xl font-display font-bold text-slate-800 tracking-tight">
              Medico
            </span>
          </div>

          <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Welcome back</h1>
          <p className="text-slate-500 mb-10 font-medium">Please enter your details to sign in to your account.</p>

          <div className="flex bg-slate-50 p-1.5 rounded-2xl mb-10 border border-slate-100">
            <button 
              onClick={() => setRole('patient')}
              className={`flex-1 py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 ${role === 'patient' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <UserCircle2 className="w-4 h-4" />
              <span>Patient</span>
            </button>
            <button 
              onClick={() => setRole('provider')}
              className={`flex-1 py-3 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 ${role === 'provider' ? 'bg-white text-primary shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Provider</span>
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                <input 
                  type="email" 
                  required
                  className="w-full pl-12 pr-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400 font-medium outline-none" 
                  placeholder="name@example.com" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                <a href="#" className="text-xs font-bold text-primary hover:underline">Forgot?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                <input 
                  type="password" 
                  required
                  className="w-full pl-12 pr-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400 font-medium outline-none" 
                  placeholder="••••••••" 
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 px-1">
              <input type="checkbox" className="rounded-md border-slate-200 text-primary focus:ring-primary/20" />
              <span className="text-sm text-slate-500 font-medium">Remember me for 30 days</span>
            </div>

            <button 
              type="submit"
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center space-x-2 shadow-xl shadow-slate-200"
            >
              <span>Sign In</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          <p className="text-center mt-12 text-slate-500 font-medium">
            Don't have an account? <a href="#" className="text-primary hover:underline font-bold">Sign up for free</a>
          </p>
        </motion.div>
      </div>

      {/* Right Side: Image/Branding */}
      <div className="hidden lg:block flex-1 relative overflow-hidden bg-slate-900">
        <img 
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay scale-110"
          alt="Medical background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        
        <div className="absolute bottom-20 left-20 right-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="p-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/10 inline-block mb-8">
              <ShieldCheck className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-5xl font-display font-bold text-white mb-6 leading-tight">
              Simplified <br /> Healthcare for <br /> Modern Families.
            </h2>
            <p className="text-slate-300 text-xl leading-relaxed max-w-md">
              "Medico has completely transformed how I manage my parents' health. The peace of mind is priceless."
            </p>
            <div className="mt-8 flex items-center space-x-4">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="" />
                  </div>
                ))}
              </div>
              <span className="text-slate-400 font-medium">Trusted by 10k+ users</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;
