import React from 'react';
import { Users, FileText, Calendar, Brain, Clock, ArrowRight, Plus, Search, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import { set } from 'mongoose';
import { useState } from 'react';
import { useEffect } from 'react';
import { use } from 'react';

export default function Dashboard() {
  const stats = [
    { label: 'Total Patients', value: 156, icon: Users, color: 'bg-blue-500', trend: '+12%' },
    { label: 'Today\'s Appointments', value: 8, icon: Calendar, color: 'bg-green-500', trend: '+3' },
    { label: 'Pending Follow-ups', value: 5, icon: Clock, color: 'bg-yellow-500', trend: '-2' },
    { label: 'AI Suggestions', value: 12, icon: Brain, color: 'bg-purple-500', trend: '+5' }
  ];

  const todayAppointments = [
    { id: 1, patient: 'John Doe', time: '09:00 AM', type: 'Check-up', status: 'confirmed' },
    { id: 2, patient: 'Jane Smith', time: '10:30 AM', type: 'Follow-up', status: 'confirmed' },
    { id: 3, patient: 'Robert Johnson', time: '02:00 PM', type: 'Consultation', status: 'pending' },
    { id: 4, patient: 'Emily Davis', time: '03:30 PM', type: 'Treatment', status: 'confirmed' }
  ];

  const aiSuggestions = [
    { id: 1, patient: 'John Doe', suggestion: 'Consider adjusting blood pressure medication dosage', priority: 'high' },
    { id: 2, patient: 'Jane Smith', suggestion: 'Schedule follow-up blood test within 2 weeks', priority: 'medium' },
    { id: 3, patient: 'Robert Johnson', suggestion: 'Recommend physical therapy consultation', priority: 'low' }
  ];

  const recentActivity = [
    { id: 1, action: 'New patient registered', patient: 'Emily Davis', time: '2 hours ago' },
    { id: 2, action: 'Treatment plan updated', patient: 'John Doe', time: '4 hours ago' },
    { id: 3, action: 'Appointment scheduled', patient: 'Jane Smith', time: '5 hours ago' }
  ];

  const recentPatients = [
    { id: 1, name: 'John Doe', age: 45, condition: 'Hypertension', lastVisit: '2024-11-10' },
    { id: 2, name: 'Jane Smith', age: 32, condition: 'Diabetes Type 2', lastVisit: '2024-11-12' },
    { id: 3, name: 'Robert Johnson', age: 58, condition: 'Arthritis', lastVisit: '2024-11-08' }
  ];
   
  const navigate= useNavigate();


const [DoctorInfo, setDoctorInfo] = useState(null);

useEffect(() => {
  getdoctors();
}, []);

const getdoctors = async () => {
  try {
    const data = await api.get('/auth/getdoctors', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });
    setDoctorInfo(data.data);
  } catch (error) {
    console.error("Error fetching doctor info", error); 
  }
};



  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
          {DoctorInfo ? (
          <h1 className="text-3xl font-bold mb-2">
          Welcome back, {DoctorInfo[0].name}! 👋
          </h1>
          ) : (
          <p>Loading...</p>
        )}
          <p className="text-blue-100">Here's what's happening with your patients today</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-semibold text-green-600">{stat.trend}</span>
              </div>
              <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
              <span className="text-3xl font-bold text-gray-800">{stat.value}</span>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Today's Appointments - Takes 2 columns */}
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Today's Appointments</h2>
              <button className="text-blue-600 hover:underline text-sm font-semibold">
                View All
              </button>
            </div>
            <div className="space-y-3">
              {todayAppointments.map((apt) => (
                <div key={apt.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Calendar className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{apt.patient}</p>
                      <p className="text-sm text-gray-500">{apt.type} • {apt.time}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {apt.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition shadow-sm"
              onClick={() => navigate('/add-patient')}>
                <Plus className="w-5 h-5" />
                <span className="font-semibold">Add New Patient</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition shadow-sm"
              onClick={() => navigate('/treatment-input')}>
                <Brain className="w-5 h-5" />
                <span className="font-semibold">Generate AI Treatment</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition shadow-sm">
                <Calendar className="w-5 h-5" />
                <span className="font-semibold">Schedule Appointment</span>
              </button>
              <button className="w-full flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-700 transition shadow-sm"
              onClick={() => navigate('/patients')}>
                <Search className="w-5 h-5" />
                <span className="font-semibold">Search Patients</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Grid */}
        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"> */}
          
          {/* AI Suggestions */}
          {/* <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Brain className="w-6 h-6 text-purple-600" />
              <h2 className="text-xl font-bold text-gray-800">AI Suggestions</h2>
            </div>
            <div className="space-y-3">
              {aiSuggestions.map((suggestion) => (
                <div key={suggestion.id} className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition">
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-semibold text-gray-800 text-sm">{suggestion.patient}</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      suggestion.priority === 'high' ? 'bg-red-100 text-red-700' :
                      suggestion.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {suggestion.priority}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{suggestion.suggestion}</p>
                  <button className="text-purple-600 hover:underline text-xs font-semibold mt-2">
                    View Details →
                  </button>
                </div>
              ))}
            </div>
          </div> */}

          {/* Recent Activity */}
          {/* <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className="bg-blue-100 p-2 rounded-lg mt-1">
                    <Activity className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">{activity.action}</p>
                    <p className="text-xs text-gray-600">{activity.patient}</p>
                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-center text-blue-600 hover:underline text-sm font-semibold">
              View All Activity
            </button>
          </div>
        </div> */}

        {/* Recent Patients */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Recent Patients</h2>
            <button className="text-blue-600 hover:underline text-sm font-semibold">
              View All Patients
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentPatients.map((patient) => (
              <div 
                key={patient.id} 
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {patient.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{patient.name}</p>
                    <p className="text-xs text-gray-500">Age {patient.age}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">{patient.condition}</p>
                <p className="text-xs text-gray-400">Last visit: {patient.lastVisit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}