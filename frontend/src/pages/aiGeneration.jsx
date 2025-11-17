import React, { useState, useEffect } from 'react';
import { Brain, Check, Download, Edit, Share2, Pill, Activity, Calendar, FileText, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AIGeneration() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [treatmentPlan, setTreatmentPlan] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    // Simulate AI generation progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setLoading(false);
          // Generate treatment plan
          setTreatmentPlan({
            patient: 'John Doe',
            diagnosis: 'Hypertension with metabolic syndrome',
            generatedAt: new Date().toLocaleString(),
            confidence: 94,
            medications: [
              {
                name: 'Lisinopril',
                dosage: '10mg once daily',
                duration: '3 months',
                instructions: 'Take in the morning with or without food',
                sideEffects: 'Dry cough, dizziness, headache',
                contraindications: 'Pregnancy, bilateral renal artery stenosis'
              },
              {
                name: 'Metformin',
                dosage: '500mg twice daily',
                duration: '3 months',
                instructions: 'Take with meals to reduce GI upset',
                sideEffects: 'Nausea, diarrhea, vitamin B12 deficiency',
                contraindications: 'Severe renal impairment, metabolic acidosis'
              },
              {
                name: 'Atorvastatin',
                dosage: '20mg once daily',
                duration: '6 months',
                instructions: 'Take at bedtime',
                sideEffects: 'Muscle pain, liver enzyme elevation',
                contraindications: 'Active liver disease, pregnancy'
              }
            ],
            lifestyle: [
              {
                category: 'Diet',
                recommendations: [
                  'DASH diet - rich in fruits, vegetables, whole grains',
                  'Limit sodium intake to <2000mg per day',
                  'Reduce saturated fat intake',
                  'Increase fiber intake to 25-30g daily'
                ]
              },
              {
                category: 'Exercise',
                recommendations: [
                  'Moderate aerobic exercise 150 minutes per week',
                  'Resistance training 2-3 times per week',
                  'Daily walking for 30 minutes',
                  'Avoid prolonged sitting'
                ]
              },
              {
                category: 'Monitoring',
                recommendations: [
                  'Home blood pressure monitoring twice daily',
                  'Daily weight tracking',
                  'Food diary for first month',
                  'Regular blood glucose monitoring'
                ]
              }
            ],
            followUp: [
              { timing: '2 weeks', purpose: 'Check blood pressure response, assess medication tolerance' },
              { timing: '1 month', purpose: 'Lab work - lipid panel, HbA1c, liver function tests' },
              { timing: '3 months', purpose: 'Comprehensive review, adjust medications as needed' }
            ],
            warnings: [
              'Monitor for signs of hypoglycemia',
              'Watch for muscle pain or weakness (statin-related)',
              'Report persistent dry cough immediately',
              'Avoid potassium supplements without consulting'
            ],
            labTests: [
              'Basic metabolic panel',
              'Lipid panel',
              'HbA1c',
              'Liver function tests',
              'Vitamin B12 levels (baseline)'
            ]
          });
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-6 flex items-center justify-center">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-2xl shadow-lg p-12">
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-6">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full animate-pulse"></div>
                <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center">
                  <Brain className="w-12 h-12 text-purple-600 animate-pulse" />
                </div>
              </div>
              
              <h2 className="text-2xl font-bold text-gray-800 mb-2">AI is Analyzing Patient Data</h2>
              <p className="text-gray-600 mb-8">Generating evidence-based treatment recommendations...</p>
              
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div 
                  className="bg-gradient-to-r from-purple-600 to-blue-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              
              <p className="text-sm font-semibold text-gray-700">{progress}% Complete</p>
              
              <div className="mt-8 text-left space-y-2">
                {[
                  'Analyzing vital signs and symptoms',
                  'Reviewing medical history',
                  'Cross-referencing drug interactions',
                  'Generating treatment options',
                  'Validating recommendations'
                ].map((step, index) => (
                  <div key={index} className={`flex items-center gap-3 text-sm ${progress > index * 20 ? 'text-gray-800' : 'text-gray-400'}`}>
                    {progress > index * 20 ? (
                      <Check className="w-5 h-5 text-green-600" />
                    ) : (
                      <div className="w-5 h-5 border-2 border-gray-300 rounded-full"></div>
                    )}
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white mb-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-8 h-8" />
                <h1 className="text-3xl font-bold">AI-Generated Treatment Plan</h1>
              </div>
              <p className="text-blue-100">Patient: {treatmentPlan.patient}</p>
              <p className="text-blue-100">Diagnosis: {treatmentPlan.diagnosis}</p>
              <p className="text-sm text-blue-200 mt-2">Generated: {treatmentPlan.generatedAt}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <p className="text-sm text-blue-100">Confidence Score</p>
              <p className="text-3xl font-bold">{treatmentPlan.confidence}%</p>
            </div>
          </div>
          
          <div className="flex gap-3 mt-6">
            <button className="flex items-center gap-2 bg-white text-purple-600 px-6 py-2 rounded-lg hover:bg-blue-50 transition font-semibold">
              <Download className="w-5 h-5" />
              Download PDF
            </button>
            <button className="flex items-center gap-2 bg-white/20 backdrop-blur text-white px-6 py-2 rounded-lg hover:bg-white/30 transition font-semibold">
              <Share2 className="w-5 h-5" />
              Share
            </button>
            <button className="flex items-center gap-2 bg-white/20 backdrop-blur text-white px-6 py-2 rounded-lg hover:bg-white/30 transition font-semibold">
              <Edit className="w-5 h-5" />
              Edit Plan
            </button>
          </div>
        </div>

        {/* Warnings */}
        {treatmentPlan.warnings.length > 0 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-2">Important Warnings</h3>
                <ul className="space-y-1">
                  {treatmentPlan.warnings.map((warning, index) => (
                    <li key={index} className="text-sm text-gray-700">• {warning}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Medications */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <Pill className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-800">Prescribed Medications</h2>
          </div>
          
          <div className="space-y-4">
            {treatmentPlan.medications.map((med, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{med.name}</h3>
                    <p className="text-purple-600 font-semibold">{med.dosage}</p>
                  </div>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {med.duration}
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-gray-700 mb-1">Instructions:</p>
                    <p className="text-gray-600">{med.instructions}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700 mb-1">Common Side Effects:</p>
                    <p className="text-gray-600">{med.sideEffects}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="font-semibold text-red-600 mb-1">Contraindications:</p>
                    <p className="text-gray-600">{med.contraindications}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lifestyle Modifications */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-bold text-gray-800">Lifestyle Modifications</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {treatmentPlan.lifestyle.map((category, index) => (
              <div key={index} className="bg-green-50 rounded-lg p-4">
                <h3 className="font-bold text-gray-800 mb-3">{category.category}</h3>
                <ul className="space-y-2">
                  {category.recommendations.map((rec, recIndex) => (
                    <li key={recIndex} className="flex items-start gap-2 text-sm text-gray-700">
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Lab Tests */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <FileText className="w-6 h-6 text-orange-600" />
            <h2 className="text-xl font-bold text-gray-800">Recommended Lab Tests</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {treatmentPlan.labTests.map((test, index) => (
              <div key={index} className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-lg">
                <Check className="w-4 h-4 text-orange-600" />
                <span className="text-sm text-gray-700">{test}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Follow-up Schedule */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-6 h-6 text-purple-600" />
            <h2 className="text-xl font-bold text-gray-800">Follow-up Schedule</h2>
          </div>
          
          <div className="space-y-3">
            {treatmentPlan.followUp.map((followUp, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg">
                <div className="bg-purple-600 text-white px-3 py-1 rounded-lg font-bold text-sm">
                  {followUp.timing}
                </div>
                <div className="flex-1">
                  <p className="text-gray-700">{followUp.purpose}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition font-semibold">
            Save & Approve Treatment Plan
          </button>
          <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700">
            Request Modifications
          </button>
        </div>
      </div>
    </div>
  );
}