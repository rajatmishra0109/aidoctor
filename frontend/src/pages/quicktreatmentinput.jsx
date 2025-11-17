import React, { useState } from 'react';
import { Brain, User, FileText, AlertCircle, ChevronRight, Stethoscope } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from "../api/api.js"

export default function TreatmentInput() {

  // ---------------------------
  // FORM STATE
  // ---------------------------
  const [formData, setFormData] = useState({
    patientId: '',
    chiefComplaint: '',
    symptoms: '',
    vitalSigns: {
      bloodPressure: '',
      heartRate: '',
      temperature: '',
      respiratoryRate: '',
      oxygenSaturation: ''
    },
    physicalExamination: '',
    diagnosis: '',
    additionalNotes: ''
  });

  // ---------------------------
  // LOADING OVERLAY STATE
  // ---------------------------
  const [loading, setLoading] = useState(false);

  // ---------------------------
  // FULL SCREEN LOADING OVERLAY
  // ---------------------------
  const LoadingOverlay = () => (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <div className="bg-white/90 p-6 rounded-2xl shadow-xl flex flex-col items-center">
        <div className="animate-spin h-10 w-10 border-4 border-gray-400 border-t-transparent rounded-full mb-4"></div>
        <p className="text-gray-700 font-semibold text-lg">
          Generating treatment plan…
        </p>
      </div>
    </div>
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('vital_')) {
      const vitalName = name.replace('vital_', '');
      setFormData({
        ...formData,
        vitalSigns: {
          ...formData.vitalSigns,
          [vitalName]: value
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const navigate = useNavigate();

  // ---------------------------
  // API CALL WITH LOADING OVERLAY
  // ---------------------------
  const handleGenerateAI = async () => {
    if (!formData.symptoms || !formData.diagnosis) {
      alert("Please fill required fields (symptoms & diagnosis)");
      return;
    }

    try {
      setLoading(true); // SHOW OVERLAY

      const res = await api.post("/quicktreatment/quick-ai-treatment", formData);

      const data = res.data;

      if (!data.success) {
        alert("AI generation failed!");
        setLoading(false);
        return;
      }

      navigate("/quick-treatment-generation", {
        state: {
          treatmentPlan: data.treatmentPlan,
          formData: formData,
        }
      });

    } catch (error) {
      console.error("API Error:", error);
      alert("Error generating AI plan");
    } finally {
      setLoading(false); // HIDE OVERLAY
    }
  };

  return (
    <>
      {/* Loading Screen */}
      {loading && <LoadingOverlay />}

      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800">Quick Treatment Input</h1>
            <p className="text-gray-600 mt-1">Enter patient information to generate AI-powered treatment recommendations</p>
          </div>

          {/* Chief Complaint */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex items-center gap-2 mb-6">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <h2 className="text-xl font-bold text-gray-800">Chief Complaint</h2>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Reason for Visit
              </label>
              <input
                type="text"
                name="chiefComplaint"
                value={formData.chiefComplaint}
                onChange={handleChange}
                placeholder="e.g., Chest pain, Shortness of breath, Headache"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Vital Signs */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex items-center gap-2 mb-6">
              <Stethoscope className="w-6 h-6 text-green-600" />
              <h2 className="text-xl font-bold text-gray-800">Vital Signs</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* BP */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blood Pressure (mmHg)
                </label>
                <input
                  type="text"
                  name="vital_bloodPressure"
                  value={formData.vitalSigns.bloodPressure}
                  onChange={handleChange}
                  placeholder="120/80"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* HR */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Heart Rate (bpm)
                </label>
                <input
                  type="text"
                  name="vital_heartRate"
                  value={formData.vitalSigns.heartRate}
                  onChange={handleChange}
                  placeholder="72"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Temp */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Temperature (°F)
                </label>
                <input
                  type="text"
                  name="vital_temperature"
                  value={formData.vitalSigns.temperature}
                  onChange={handleChange}
                  placeholder="98.6"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* RR */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Respiratory Rate (breaths/min)
                </label>
                <input
                  type="text"
                  name="vital_respiratoryRate"
                  value={formData.vitalSigns.respiratoryRate}
                  onChange={handleChange}
                  placeholder="16"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* O2 */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Oxygen Saturation (%)
                </label>
                <input
                  type="text"
                  name="vital_oxygenSaturation"
                  value={formData.vitalSigns.oxygenSaturation}
                  onChange={handleChange}
                  placeholder="98"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Symptoms & Physical Examination */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex items-center gap-2 mb-6">
              <FileText className="w-6 h-6 text-purple-600" />
              <h2 className="text-xl font-bold text-gray-800">Clinical Assessment</h2>
            </div>

            <div className="space-y-4">
              {/* Symptoms */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Symptoms <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="symptoms"
                  value={formData.symptoms}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe symptoms in detail..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Physical Exam */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Physical Examination Findings
                </label>
                <textarea
                  name="physicalExamination"
                  value={formData.physicalExamination}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Document physical exam findings..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Diagnosis */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex items-center gap-2 mb-6">
              <Brain className="w-6 h-6 text-orange-600" />
              <h2 className="text-xl font-bold text-gray-800">Diagnosis & Assessment</h2>
            </div>

            <div className="space-y-4">

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Provisional Diagnosis <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="diagnosis"
                  value={formData.diagnosis}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Enter diagnosis..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Clinical Notes
                </label>
                <textarea
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Any extra clinical context..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

            </div>
          </div>

          {/* Action Button */}
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-200">
            <div className="flex items-start gap-4 mb-4">
              <Brain className="w-8 h-8 text-purple-600 flex-shrink-0" />
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  Ready to Generate AI Treatment Plan?
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  AI will analyze patient data and generate evidence-based recommendations.
                </p>
                <button
                  onClick={handleGenerateAI}
                  className="w-full md:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition font-semibold"
                >
                  <Brain className="w-5 h-5" />
                  Generate AI Treatment Plan
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
