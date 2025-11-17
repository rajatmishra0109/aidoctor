import React, { useState } from 'react';
import { Brain, User, FileText, AlertCircle, ChevronRight, Stethoscope } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TreatmentInput() {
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

  const patients = [
    { id: 1, name: 'John Doe', age: 45, condition: 'Hypertension' },
    { id: 2, name: 'Jane Smith', age: 32, condition: 'Diabetes Type 2' },
    { id: 3, name: 'Robert Johnson', age: 58, condition: 'Arthritis' },
    { id: 4, name: 'Emily Davis', age: 29, condition: 'Asthma' }
  ];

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
  const handleGenerateAI = () => {
    if (!formData.patientId || !formData.symptoms || !formData.diagnosis) {
      alert('Please fill in patient, symptoms, and diagnosis fields');
      return;
    }
    console.log('Generating AI treatment plan with:', formData);
    alert('Redirecting to AI Generation...');
  };

  const selectedPatient = patients.find(p => p.id === parseInt(formData.patientId));

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Treatment Input</h1>
          <p className="text-gray-600 mt-1">Enter patient information to generate AI-powered treatment recommendations</p>
        </div>

        {/* Patient Selection */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-2 mb-6">
            <User className="w-6 h-6 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-800">Select Patient</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Patient <span className="text-red-500">*</span>
              </label>
              <select
                name="patientId"
                value={formData.patientId}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select a patient</option>
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>
                    {patient.name} - {patient.age} yrs - {patient.condition}
                  </option>
                ))}
              </select>
            </div>
            
            {selectedPatient && (
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600 mb-1">Patient Details</p>
                <p className="font-semibold text-gray-800">{selectedPatient.name}</p>
                <p className="text-sm text-gray-600">Age: {selectedPatient.age} | Known Condition: {selectedPatient.condition}</p>
              </div>
            )}
          </div>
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
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Symptoms <span className="text-red-500">*</span>
              </label>
              <textarea
                name="symptoms"
                value={formData.symptoms}
                onChange={handleChange}
                rows="4"
                placeholder="Describe patient's symptoms in detail (onset, duration, severity, associated symptoms)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Physical Examination Findings
              </label>
              <textarea
                name="physicalExamination"
                value={formData.physicalExamination}
                onChange={handleChange}
                rows="4"
                placeholder="Document physical examination findings (inspection, palpation, percussion, auscultation)"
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
                placeholder="Enter your provisional diagnosis or differential diagnoses"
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
                placeholder="Any additional observations, lab results, or clinical context"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-200">
          <div className="flex items-start gap-4 mb-4">
            <Brain className="w-8 h-8 text-purple-600 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800 mb-2">Ready to Generate AI Treatment Plan?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Our AI will analyze the patient data and clinical assessment to generate evidence-based treatment recommendations, medication suggestions, and follow-up plans.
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
  );
}