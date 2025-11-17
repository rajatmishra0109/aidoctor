import React, { useState, createContext, useContext } from 'react';
import { Menu, X, Users, FileText, Calendar, Settings, User, LogOut, Plus, Search, Activity, Brain, Clock, ArrowRight, CheckCircle, Zap, Shield, BarChart } from 'lucide-react';
import {useNavigate} from 'react-router-dom';

// Landing Page Component
export default function LandingPage() {
  const  navigate  = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-blue-900 to-purple-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/10 backdrop-blur-lg border-b border-white/20 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-400 to-purple-500 p-2 rounded-xl">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">MedAssist AI</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/login')}
              className="text-white hover:text-blue-200 transition"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="bg-white text-blue-900 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-200 px-4 py-2 rounded-full mb-6">
                <Zap className="w-4 h-4" />
                <span className="text-sm font-medium">AI-Powered Healthcare</span>
              </div>
              <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
                Transform Patient Care with <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Intelligent AI</span>
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Streamline diagnoses, generate personalized treatment plans, and manage patient care with cutting-edge artificial intelligence technology.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => navigate('/signup')}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition flex items-center gap-2"
                >
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="bg-white/10 backdrop-blur text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 transition">
                  Watch Demo
                </button>
              </div>
              <div className="flex items-center gap-8 mt-12">
                <div>
                  <div className="text-3xl font-bold text-white">10K+</div>
                  <div className="text-blue-200 text-sm">Healthcare Providers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">50K+</div>
                  <div className="text-blue-200 text-sm">Patients Treated</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white">99.9%</div>
                  <div className="text-blue-200 text-sm">Accuracy Rate</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl blur-3xl opacity-30"></div>
              <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-6 rounded-2xl border border-white/20">
                    <div className="flex items-center gap-3 mb-3">
                      <Brain className="w-8 h-8 text-blue-300" />
                      <span className="text-white font-semibold">AI Analysis Complete</span>
                    </div>
                    <div className="text-blue-100 text-sm">Treatment plan generated in 2.3 seconds</div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <BarChart className="w-6 h-6 text-purple-300 mb-2" />
                      <div className="text-white font-semibold">Real-time Insights</div>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <Shield className="w-6 h-6 text-blue-300 mb-2" />
                      <div className="text-white font-semibold">HIPAA Compliant</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Powerful Features for Modern Healthcare</h2>
            <p className="text-xl text-blue-200">Everything you need to deliver exceptional patient care</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: 'AI Treatment Plans',
                description: 'Generate evidence-based treatment recommendations using advanced machine learning algorithms.',
                color: 'from-purple-500 to-pink-500'
              },
              {
                icon: Users,
                title: 'Patient Management',
                description: 'Comprehensive patient records, history tracking, and seamless appointment scheduling.',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                icon: BarChart,
                title: 'Analytics Dashboard',
                description: 'Real-time insights and data visualization to track patient outcomes and treatment efficacy.',
                color: 'from-green-500 to-emerald-500'
              },
              {
                icon: Shield,
                title: 'Secure & Compliant',
                description: 'Enterprise-grade security with full HIPAA compliance and end-to-end encryption.',
                color: 'from-orange-500 to-red-500'
              },
              {
                icon: Calendar,
                title: 'Smart Scheduling',
                description: 'Intelligent follow-up reminders and automated appointment management system.',
                color: 'from-indigo-500 to-purple-500'
              },
              {
                icon: FileText,
                title: 'Digital Reports',
                description: 'Generate comprehensive reports and share treatment plans with patients instantly.',
                color: 'from-teal-500 to-blue-500'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/20 hover:bg-white/15 transition group cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${feature.color} p-4 rounded-xl inline-block mb-4 group-hover:scale-110 transition`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-blue-200">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Why Healthcare Professionals Choose MedAssist AI</h2>
              <div className="space-y-4">
                {[
                  'Save 3+ hours daily on administrative tasks',
                  'Reduce diagnostic errors by 47% with AI assistance',
                  'Improve patient satisfaction scores by 35%',
                  'Access evidence-based recommendations instantly',
                  'Seamlessly integrate with existing EMR systems',
                  'Get 24/7 support from our medical tech team'
                ].map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <span className="text-blue-100 text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-12 rounded-3xl border border-white/20 backdrop-blur-lg">
              <div className="text-center">
                <div className="text-5xl font-bold text-white mb-2">$49</div>
                <div className="text-blue-200 mb-8">per user / month</div>
                <button
                  onClick={() => navigate('/signup')}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition"
                >
                  Start Your Free Trial
                </button>
                <div className="mt-6 text-sm text-blue-200">
                  ✓ 14-day free trial • No credit card required • Cancel anytime
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6">Ready to Transform Your Practice?</h2>
          <p className="text-xl text-blue-200 mb-8">Join thousands of healthcare providers using AI to deliver better patient outcomes</p>
          <button
            onClick={() => navigate('/signup')}
            className="bg-white text-blue-900 px-10 py-5 rounded-xl font-bold text-lg hover:shadow-2xl hover:scale-105 transition inline-flex items-center gap-3"
          >
            Get Started Free
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center text-blue-200">
          <p>&copy; 2024 MedAssist AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}