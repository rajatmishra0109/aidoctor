import React, { useState } from 'react';
import { Calendar, Clock, User, FileText, Save, Bell, Plus, ChevronLeft, ChevronRight } from 'lucide-react';

export default function FollowUpScheduler() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [formData, setFormData] = useState({
    patientId: '',
    appointmentType: '',
    date: '',
    time: '',
    duration: '30',
    reason: '',
    notes: '',
    reminderEnabled: true,
    reminderTime: '24'
  });

  const patients = [
    { id: 1, name: 'John Doe', lastVisit: '2024-11-10', condition: 'Hypertension' },
    { id: 2, name: 'Jane Smith', lastVisit: '2024-11-12', condition: 'Diabetes Type 2' },
    { id: 3, name: 'Robert Johnson', lastVisit: '2024-11-08', condition: 'Arthritis' },
    { id: 4, name: 'Emily Davis', lastVisit: '2024-11-05', condition: 'Asthma' }
  ];

  const upcomingAppointments = [
    { 
      id: 1, 
      patient: 'John Doe', 
      date: '2024-11-15', 
      time: '09:00 AM', 
      type: 'Follow-up',
      status: 'confirmed'
    },
    { 
      id: 2, 
      patient: 'Jane Smith', 
      date: '2024-11-16', 
      time: '10:30 AM', 
      type: 'Check-up',
      status: 'confirmed'
    },
    { 
      id: 3, 
      patient: 'Robert Johnson', 
      date: '2024-11-17', 
      time: '02:00 PM', 
      type: 'Consultation',
      status: 'pending'
    },
    { 
      id: 4, 
      patient: 'Emily Davis', 
      date: '2024-11-18', 
      time: '11:00 AM', 
      type: 'Treatment Review',
      status: 'confirmed'
    }
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM', '05:00 PM'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (!formData.patientId || !formData.date || !formData.time) {
      alert('Please fill in all required fields');
      return;
    }
    console.log('Scheduling appointment:', formData);
    alert('Appointment scheduled successfully!');
  };

  const selectedPatient = patients.find(p => p.id === parseInt(formData.patientId));

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Follow-up Scheduler</h1>
          <p className="text-gray-600 mt-1">Schedule and manage patient appointments</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Scheduling Form */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Patient Selection */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-6">
                <User className="w-6 h-6 text-blue-600" />
                <h2 className="text-xl font-bold text-gray-800">Patient Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Patient <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="patientId"
                    value={formData.patientId}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Choose a patient</option>
                    {patients.map(patient => (
                      <option key={patient.id} value={patient.id}>
                        {patient.name} - {patient.condition}
                      </option>
                    ))}
                  </select>
                </div>
                
                {selectedPatient && (
                  <div className="md:col-span-2 bg-blue-50 p-4 rounded-lg">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Last Visit</p>
                        <p className="font-semibold text-gray-800">{selectedPatient.lastVisit}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Condition</p>
                        <p className="font-semibold text-gray-800">{selectedPatient.condition}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Appointment Details */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-6">
                <Calendar className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-bold text-gray-800">Appointment Details</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Appointment Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="appointmentType"
                    value={formData.appointmentType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select type</option>
                    <option value="follow-up">Follow-up</option>
                    <option value="check-up">Check-up</option>
                    <option value="consultation">Consultation</option>
                    <option value="treatment">Treatment</option>
                    <option value="lab-review">Lab Review</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select time</option>
                    {timeSlots.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration (minutes)
                  </label>
                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">1 hour</option>
                  </select>
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Appointment
                  </label>
                  <input
                    type="text"
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    placeholder="e.g., Blood pressure check, Lab results review"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Any special instructions or notes..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Reminder Settings */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-6">
                <Bell className="w-6 h-6 text-purple-600" />
                <h2 className="text-xl font-bold text-gray-800">Reminder Settings</h2>
              </div>
              
              <div className="space-y-4">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="reminderEnabled"
                    checked={formData.reminderEnabled}
                    onChange={(e) => setFormData({ ...formData, reminderEnabled: e.target.checked })}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 font-medium">Send appointment reminder</span>
                </label>
                
                {formData.reminderEnabled && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Send reminder
                    </label>
                    <select
                      name="reminderTime"
                      value={formData.reminderTime}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="1">1 hour before</option>
                      <option value="24">24 hours before</option>
                      <option value="48">2 days before</option>
                      <option value="168">1 week before</option>
                    </select>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleSubmit}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition font-semibold"
              >
                <Save className="w-5 h-5" />
                Schedule Appointment
              </button>
              <button
                onClick={() => setFormData({
                  patientId: '',
                  appointmentType: '',
                  date: '',
                  time: '',
                  duration: '30',
                  reason: '',
                  notes: '',
                  reminderEnabled: true,
                  reminderTime: '24'
                })}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Upcoming Appointments Sidebar */}
          <div className="space-y-6">
            
            {/* Calendar Widget */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Calendar</h2>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-blue-600">{selectedDate.getDate()}</p>
                <p className="text-sm text-gray-600">
                  {selectedDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-800">Upcoming Appointments</h2>
                <button className="text-blue-600 hover:underline text-sm font-semibold">
                  View All
                </button>
              </div>
              
              <div className="space-y-3">
                {upcomingAppointments.slice(0, 4).map((apt) => (
                  <div key={apt.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-gray-800 text-sm">{apt.patient}</p>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        apt.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <Calendar className="w-3 h-3" />
                      {apt.date}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600 mt-1">
                      <Clock className="w-3 h-3" />
                      {apt.time} - {apt.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl shadow-sm p-6 text-white">
              <h2 className="text-lg font-bold mb-4">Today's Schedule</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Total Appointments</span>
                  <span className="text-2xl font-bold">8</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Confirmed</span>
                  <span className="text-2xl font-bold">6</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-blue-100">Pending</span>
                  <span className="text-2xl font-bold">2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}