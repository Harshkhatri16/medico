import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, UserCircle2, ClipboardCheck, ArrowRight, ShieldCheck } from 'lucide-react';

const ProviderRegister = () => {
  const [role, setRole] = React.useState('nurse');

  return (
    <div className="bg-white min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Left Side: Content */}
          <div className="lg:w-1/2">
            <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-bold mb-8 uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Partner with Medico</span>
            </div>
            <h1 className="text-5xl lg:text-6xl font-display font-bold text-slate-900 leading-tight mb-8">
              Join Our Network of <br />
              <span className="text-accent underline decoration-accent/20 underline-offset-8">Care Providers</span>
            </h1>
            <p className="text-xl text-slate-500 mb-12 leading-relaxed">
              Become a part of the fastest-growing healthcare network. Offer your services to thousands of patients looking for home care.
            </p>

            <div className="space-y-8">
              {[
                { title: 'Flexible Schedule', desc: 'Work when you want, where you want. You are in control of your time.', icon: <ClipboardCheck className="w-6 h-6" /> },
                { title: 'Fast Payments', desc: 'Get paid weekly directly to your bank account with transparent earnings.', icon: <Stethoscope className="w-6 h-6" /> },
                { title: 'Wide Patient Reach', desc: 'Connect with patients in your locality who need your specific expertise.', icon: <UserCircle2 className="w-6 h-6" /> },
              ].map((benefit, i) => (
                <div key={i} className="flex items-start space-x-6">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-accent">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-display font-bold text-slate-900 mb-2">{benefit.title}</h4>
                    <p className="text-slate-500 leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:w-1/2 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-10 lg:p-14 rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16" />
              
              <h2 className="text-3xl font-display font-bold text-slate-900 mb-8">Create Provider Account</h2>
              
              <div className="flex bg-slate-50 p-1.5 rounded-2xl mb-10">
                <button 
                  onClick={() => setRole('nurse')}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${role === 'nurse' ? 'bg-white text-accent shadow-sm shadow-accent/10' : 'text-slate-400'}`}
                >
                  I'm a Nurse
                </button>
                <button 
                  onClick={() => setRole('doctor')}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all ${role === 'doctor' ? 'bg-white text-accent shadow-sm shadow-accent/10' : 'text-slate-400'}`}
                >
                  I'm a Doctor
                </button>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input type="text" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/20 placeholder:text-slate-400 font-medium" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">License ID</label>
                    <input type="text" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/20 placeholder:text-slate-400 font-medium" placeholder="MED-12345" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Specialization</label>
                  <input type="text" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/20 placeholder:text-slate-400 font-medium" placeholder="e.g. Critical Care, Pediatrics" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Experience (Years)</label>
                  <input type="number" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/20 placeholder:text-slate-400 font-medium" placeholder="5" />
                </div>

                <div className="space-y-2 pb-4">
                  <label className="text-sm font-bold text-slate-700 ml-1">Bio / Profile Summary</label>
                  <textarea className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-accent/20 placeholder:text-slate-400 font-medium h-32 resize-none" placeholder="Briefly describe your medical expertise..." />
                </div>

                <button className="w-full bg-accent text-white py-5 rounded-[1.5rem] font-bold text-lg hover:bg-accent/90 transition-all flex items-center justify-center space-x-2 shadow-xl shadow-accent/20">
                  <span>Complete Registration</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>

              <p className="text-center mt-8 text-slate-400 text-sm font-medium">
                Already have an account? <a href="#" className="text-accent hover:underline">Login here</a>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderRegister;
