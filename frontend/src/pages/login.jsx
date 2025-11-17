import React, { useState, createContext, useContext } from 'react';
import { Menu, X, Users, FileText, Calendar, Settings, User, LogOut, Plus, Search, Activity, Brain, Clock, ArrowRight, CheckCircle, Zap, Shield, BarChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api.js';
// Login Component
export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const  navigate  = useNavigate();

  const handleSubmit = (e) => {
      e.preventDefault();
      api.post('/auth/login', {email,password})
      .then((response) => {
          console.log('Login successful:', response.data);
          // Store the token in localStorage or context
          localStorage.setItem('token', response.data.token);
          // Redirect to dashboard or another page
          navigate('/dashboard');
      })
      .catch((error) => {
          console.error('Login failed:', error.response ? error.response.data : error.message);
          alert('Login failed: ' + (error.response ? error.response.data.message : error.message));
      }); 
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-4">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-600 mt-2">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="doctor@example.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="••••••••"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition"
          >
            Sign In
          </button>
        </form>
        <div className="mt-6 text-center">
          <button onClick={() => navigate('/')} className="text-gray-600 hover:text-gray-800 text-sm mb-2">
            ← Back to home
          </button>
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <button onClick={() => navigate('/signup')} className="text-blue-600 font-semibold hover:underline">
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}