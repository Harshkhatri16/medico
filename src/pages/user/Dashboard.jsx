import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  CreditCard, 
  User, 
  Settings, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  MapPin, 
  LogOut,
  Bell
} from 'lucide-react';
import { bookingHistory } from '../../data/mockData';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const userName = localStorage.getItem('userName') || 'Alex Johnson';

  return (
    <div className="bg-slate-50 min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Hello, {userName.split(' ')[0]}!</h1>
            <p className="text-slate-500 font-medium">Manage your bookings and profile from your personal dashboard.</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-primary transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">
              {userName.charAt(0)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-2">
            {[
              { id: 'bookings', label: 'My Bookings', icon: <Calendar className="w-5 h-5" /> },
              { id: 'profile', label: 'Profile Settings', icon: <User className="w-5 h-5" /> },
              { id: 'payments', label: 'Payment Methods', icon: <CreditCard className="w-5 h-5" /> },
              { id: 'settings', label: 'Account Settings', icon: <Settings className="w-5 h-5" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all font-bold ${
                  activeTab === tab.id 
                  ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                  : 'bg-white text-slate-500 hover:bg-white/80 hover:text-slate-900 border border-slate-100'
                }`}
              >
                <div className="flex items-center space-x-4">
                  {tab.icon}
                  <span>{tab.label}</span>
                </div>
                {activeTab === tab.id && <ChevronRight className="w-4 h-4" />}
              </button>
            ))}
            
            <button className="w-full flex items-center space-x-4 px-6 py-4 text-rose-500 font-bold hover:bg-rose-50 rounded-2xl transition-all mt-8">
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'bookings' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {[
                    { label: 'Total Bookings', value: '12', icon: <Calendar className="text-primary" />, bg: 'bg-primary/10' },
                    { label: 'Upcoming', value: '1', icon: <Clock className="text-amber-500" />, bg: 'bg-amber-50' },
                    { label: 'Total Spent', value: '$450', icon: <CreditCard className="text-secondary" />, bg: 'bg-secondary/10' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center space-x-4">
                      <div className={`p-4 rounded-2xl ${stat.bg}`}>
                        {stat.icon}
                      </div>
                      <div>
                        <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                        <p className="text-2xl font-display font-bold text-slate-900">{stat.value}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* History List */}
                <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                  <div className="px-8 py-6 border-b border-slate-50 flex justify-between items-center">
                    <h3 className="text-xl font-display font-bold text-slate-900">Booking History</h3>
                    <button className="text-primary font-bold text-sm hover:underline">Download all</button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50/50">
                          <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Provider</th>
                          <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Date & Time</th>
                          <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                          <th className="px-8 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {bookingHistory.map((booking) => (
                          <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-8 py-6">
                              <div className="flex items-center space-x-4">
                                <img src={booking.image} alt="" className="w-10 h-10 rounded-xl object-cover" />
                                <div>
                                  <p className="font-bold text-slate-900">{booking.provider}</p>
                                  <p className="text-xs text-slate-400 font-medium">{booking.service}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <p className="font-bold text-slate-700">{booking.date}</p>
                              <p className="text-xs text-slate-400 font-medium">{booking.time}</p>
                            </td>
                            <td className="px-8 py-6">
                              <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                                booking.status === 'Confirmed' 
                                ? 'bg-primary/10 text-primary' 
                                : 'bg-secondary/10 text-secondary'
                              }`}>
                                {booking.status === 'Confirmed' ? <Clock className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                                <span>{booking.status}</span>
                              </span>
                            </td>
                            <td className="px-8 py-6 text-right">
                              <p className="font-bold text-slate-900">{booking.amount}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase">Paid via Card</p>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-10">
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-8">Profile Information</h3>
                <form className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                      <input type="text" defaultValue={userName} className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 font-medium outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                      <input type="email" defaultValue="alex.j@example.com" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 font-medium outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Phone Number</label>
                      <input type="tel" defaultValue="+1 (555) 000-0000" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 font-medium outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700 ml-1">Home Address</label>
                      <input type="text" defaultValue="123 Patient Lane, New York, NY" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 font-medium outline-none" />
                    </div>
                  </div>
                  
                  <div className="pt-4 flex justify-end">
                    <button type="button" className="bg-primary text-white px-10 py-4 rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
                      Save Changes
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
