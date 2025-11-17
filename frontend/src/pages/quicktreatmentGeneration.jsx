import React, { useState, useEffect } from "react";
import {
  Brain,
  Check,
  Download,
  Edit,
  Share2,
  Pill,
  Activity,
  Calendar,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function QuickAIGeneration() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();

  const treatmentPlan = location.state?.treatmentPlan;
  const formData = location.state?.formData;

  // Redirect if user comes without data
  useEffect(() => {
    if (!treatmentPlan) {
      navigate("/"); 
    }
  }, [treatmentPlan]);

  // Simple progress loader until UI displays plan
  useEffect(() => {
    if (!treatmentPlan) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setLoading(false);
          return 100;
        }
        return prev + 3;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [treatmentPlan]);

  if (!treatmentPlan) return null;

  // -------------------------
  // LOADING SCREEN
  // -------------------------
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

              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                AI is Analyzing Patient Data
              </h2>
              <p className="text-gray-600 mb-8">
                Generating evidence-based treatment recommendations...
              </p>

              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div
                  className="bg-gradient-to-r from-purple-600 to-blue-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              <p className="text-sm font-semibold text-gray-700">
                {progress}% Complete
              </p>

              <div className="mt-8 text-left space-y-2">
                {[
                  "Analyzing vital signs and symptoms",
                  "Reviewing medical history",
                  "Cross-referencing drug interactions",
                  "Generating treatment options",
                  "Finalizing recommendations",
                ].map((step, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 text-sm ${
                      progress > index * 20
                        ? "text-gray-800"
                        : "text-gray-400"
                    }`}
                  >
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

  // -------------------------
  // FINAL TREATMENT PLAN PAGE
  // -------------------------
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white mb-6">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Brain className="w-8 h-8" />
                <h1 className="text-3xl font-bold">AI-Generated Treatment Plan</h1>
              </div>
              <p className="text-blue-100">
                Patient: {formData?.patientId || "Unknown"}
              </p>
              <p className="text-blue-100">
                Diagnosis: {treatmentPlan.diagnosis}
              </p>
              <p className="text-sm text-blue-200 mt-2">
                Generated: {treatmentPlan.generatedAt}
              </p>
            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
              <p className="text-sm text-blue-100">Confidence Score</p>
              <p className="text-3xl font-bold">{treatmentPlan.confidence}%</p>
            </div>
          </div>

          {/* <div className="flex gap-3 mt-6">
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
          </div> */}
        </div>

        {/* WARNINGS */}
        {treatmentPlan.warnings?.length > 0 && (
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-lg mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-gray-800 mb-2">
                  Important Warnings
                </h3>
                <ul className="space-y-1">
                  {treatmentPlan.warnings.map((w, i) => (
                    <li key={i} className="text-sm text-gray-700">
                      • {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* MEDICATIONS */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <Pill className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-800">
              Prescribed Medications
            </h2>
          </div>

          <div className="space-y-4">
            {treatmentPlan.medications?.map((med, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      {med.name}
                    </h3>
                    <p className="text-purple-600 font-semibold">{med.dosage}</p>
                  </div>
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {med.duration}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-semibold text-gray-700 mb-1">
                      Instructions:
                    </p>
                    <p className="text-gray-600">{med.instructions}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-700 mb-1">
                      Common Side Effects:
                    </p>
                    <p className="text-gray-600">{med.sideEffects}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="font-semibold text-red-600 mb-1">
                      Contraindications:
                    </p>
                    <p className="text-gray-600">{med.contraindications}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* LIFESTYLE MODIFICATIONS */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <Activity className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-bold text-gray-800">
              Lifestyle Modifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {treatmentPlan.lifestyle?.map((category, index) => (
              <div key={index} className="bg-green-50 rounded-lg p-4">
                <h3 className="font-bold text-gray-800 mb-3">
                  {category.category}
                </h3>
                <ul className="space-y-2">
                  {category.recommendations.map((rec, recIndex) => (
                    <li
                      key={recIndex}
                      className="flex items-start gap-2 text-sm text-gray-700"
                    >
                      <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* LAB TESTS */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <FileText className="w-6 h-6 text-orange-600" />
            <h2 className="text-xl font-bold text-gray-800">
              Recommended Lab Tests
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {treatmentPlan.labTests?.map((test, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-lg"
              >
                <Check className="w-4 h-4 text-orange-600" />
                <span className="text-sm text-gray-700">{test}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FOLLOW-UP */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="w-6 h-6 text-purple-600" />
            <h2 className="text-xl font-bold text-gray-800">
              Follow-up Schedule
            </h2>
          </div>

          <div className="space-y-3">
            {treatmentPlan.followUp?.map((f, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg"
              >
                <div className="bg-purple-600 text-white px-3 py-1 rounded-lg font-bold text-sm">
                  {f.timing}
                </div>
                <p className="text-gray-700">{f.purpose}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-4">
          <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition font-semibold"
            onClick={()=>{
              window.print()
            }}>
            Download Report
          </button>
          <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition font-semibold text-gray-700"
            onClick={()=> navigate('/dashboard')}>
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
