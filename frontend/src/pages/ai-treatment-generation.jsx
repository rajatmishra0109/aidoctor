import React, { useState,useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/api.js';
import { useNavigate } from 'react-router-dom';
import { 
  User, Calendar, Phone, Mail, ArrowLeft, FileText, Activity, 
  Heart, Thermometer, Wind, Droplets, Brain, Plus, Upload, 
  Download, Eye, Clock, AlertCircle, Pill, Stethoscope, 
  TrendingUp, ChevronRight
} from 'lucide-react';

export default function PatientDetail() {
  const [showNewGeneration, setShowNewGeneration] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [newVisitData, setNewVisitData] = useState({
    chiefComplaint: '',
    symptoms: '',
    bloodPressure: '',
    heartRate: '',
    temperature: '',
    respiratoryRate: '',
    oxygenSaturation: '',
    weight: '',
    additionalNotes: ''
  });

 const [patient, setPatient] = useState({
  id: "",
  name: "",
  gender: "",
  age: "",
  phone: "",
  email: "",
  address: "",
  bloodType: "",
  allergies: [],
  chronicConditions: [],
  insuranceProvider: "",
  insuranceNumber: "",
  emergencyContact: "",
  emergencyPhone: ""
});

  //const [visitHistory, setVisitHistory] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Mock patient data
  // const patient = {
  //   id: 1,
  //   name: 'John Doe',
  //   age: 45,
  //   gender: 'Male',
  //   bloodType: 'A+',
  //   phone: '(555) 123-4567',
  //   email: 'john.doe@email.com',
  //   address: '123 Main St, New York, NY 10001',
  //   emergencyContact: 'Jane Doe - (555) 987-6543',
  //   allergies: ['Penicillin', 'Peanuts'],
  //   chronicConditions: ['Hypertension', 'Type 2 Diabetes']
  // };

  // Mock visit history
  const visitHistory = [
    {
      id: 1,
      date: '2024-11-10',
      type: 'Follow-up',
      doctor: 'Dr. Smith',
      chiefComplaint: 'Elevated blood pressure readings',
      vitalSigns: {
        bloodPressure: '145/95',
        heartRate: '78',
        temperature: '98.6',
        weight: '185 lbs',
        oxygenSaturation: '98%'
      },
      diagnosis: 'Hypertension - poorly controlled, Diabetes Type 2 - stable',
      aiGenerated: true,
      currentMedications: [
        'Lisinopril 10mg - Once daily',
        'Metformin 500mg - Twice daily',
        'Atorvastatin 20mg - Once daily at bedtime'
      ],
      recommendations: [
        'Increase Lisinopril to 20mg daily',
        'Continue current diabetes management',
        'Monitor blood pressure at home twice daily',
        'Follow DASH diet guidelines',
        'Increase physical activity to 30 minutes daily'
      ],
      labResults: [
        { test: 'HbA1c', value: '6.8%', status: 'normal' },
        { test: 'Total Cholesterol', value: '195 mg/dL', status: 'normal' },
        { test: 'LDL', value: '110 mg/dL', status: 'normal' },
        { test: 'Fasting Glucose', value: '125 mg/dL', status: 'elevated' }
      ],
      notes: 'Patient reports good medication compliance. Some difficulty with diet adherence.'
    },
    {
      id: 2,
      date: '2024-10-15',
      type: 'Regular Check-up',
      doctor: 'Dr. Smith',
      chiefComplaint: 'Routine follow-up',
      vitalSigns: {
        bloodPressure: '138/88',
        heartRate: '72',
        temperature: '98.4',
        weight: '183 lbs',
        oxygenSaturation: '99%'
      },
      diagnosis: 'Hypertension - controlled, Diabetes Type 2 - controlled',
      aiGenerated: true,
      currentMedications: [
        'Lisinopril 10mg - Once daily',
        'Metformin 500mg - Twice daily',
        'Atorvastatin 20mg - Once daily at bedtime'
      ],
      recommendations: [
        'Continue current medications',
        'Maintain current lifestyle modifications',
        'Schedule follow-up in 4 weeks'
      ],
      notes: 'Patient showing good progress with current treatment plan.'
    }
  ];

  useEffect(() => {
    fetchPatient();
  }, []);

  const fetchPatient = async () => {
  try {
    const res = await api.get(`/patients/getPatientById/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      }
    });
    const raw = res.data.patient;
    const transformed = {
      id: raw.id,
      name: raw.first_name + " " + raw.last_name,
      gender: raw.gender,
      age: new Date().getFullYear() - new Date(raw.date_of_birth).getFullYear(),
      phone: raw.phone,
      email: raw.email,
      address: `${raw.address}, ${raw.city}, ${raw.state} ${raw.zip_code}`,
      bloodType: raw.blood_type,
      allergies: raw.allergies ? raw.allergies.split(",") : [],
      chronicConditions: raw.medical_history ? raw.medical_history.split(",") : [],
      insuranceProvider: raw.insurance_provider,
      insuranceNumber: raw.insurance_number,
      emergencyContact: raw.emergency_contact,
      emergencyPhone: raw.emergency_phone,
    };

    setPatient(transformed);
    console.log("Transformed patient:", transformed);
  } catch (err) {
    console.error("Error fetching patient", err);
  }
};



  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setUploadedFiles([...uploadedFiles, ...files.map(f => ({ name: f.name, type: f.type }))]);
  };

  const handleNewVisitChange = (e) => {
    setNewVisitData({
      ...newVisitData,
      [e.target.name]: e.target.value
    });
  };

  const handleGenerateReport = () => {
    console.log('Generating new AI report with data:', newVisitData);
    console.log('Uploaded files:', uploadedFiles);
    alert('Redirecting to AI Generation page...');
    // Navigate to AI generation page
  };

  const handleViewReport = (visitId) => {
    console.log('Viewing report for visit:', visitId);
    alert('Opening detailed report...');
  };

  const handleDownloadReport = (visitId) => {
    console.log('Downloading report for visit:', visitId);
    alert('Downloading PDF report...');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Back Button */}
        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
         onClick={()=>navigate('/patients')}>
          <ArrowLeft className="w-5 h-5" />
          <span className="font-semibold">Back to Patients</span>
        </button>

        {/* Patient Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl font-bold border-4 border-white/30">
                {patient.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2">{patient.name}</h1>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-blue-100">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {patient.age} years • {patient.gender}
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4" />
                    Blood Type: {patient.bloodType}
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    {patient.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    {patient.email}
                  </div>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setShowNewGeneration(!showNewGeneration)}
              className="flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition font-semibold"
            >
              <Plus className="w-5 h-5" />
              New Visit
            </button>
          </div>

          {/* Health Alerts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-blue-100 mb-2">Chronic Conditions</p>
              <div className="flex flex-wrap gap-2">
                {patient.chronicConditions.map((condition, index) => (
                  <span key={index} className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {condition}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-sm text-blue-100 mb-2">Allergies</p>
              <div className="flex flex-wrap gap-2">
                {patient.allergies.map((allergy, index) => (
                  <span key={index} className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                    ⚠️ {allergy}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* New Visit Generation Section */}
        {showNewGeneration && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border-2 border-blue-500">
            <div className="flex items-center gap-2 mb-6">
              <Brain className="w-6 h-6 text-purple-600" />
              <h2 className="text-xl font-bold text-gray-800">New AI-Powered Assessment</h2>
            </div>

            {/* Chief Complaint & Symptoms */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Chief Complaint <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="chiefComplaint"
                  value={newVisitData.chiefComplaint}
                  onChange={handleNewVisitChange}
                  placeholder="e.g., Chest pain, Headache"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Current Symptoms
                </label>
                <input
                  type="text"
                  name="symptoms"
                  value={newVisitData.symptoms}
                  onChange={handleNewVisitChange}
                  placeholder="Describe symptoms"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Vital Signs */}
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-gray-800">Current Vital Signs</h3>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-2">
                    <Heart className="w-4 h-4 inline mr-1" />
                    BP (mmHg)
                  </label>
                  <input
                    type="text"
                    name="bloodPressure"
                    value={newVisitData.bloodPressure}
                    onChange={handleNewVisitChange}
                    placeholder="120/80"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-2">
                    <Activity className="w-4 h-4 inline mr-1" />
                    HR (bpm)
                  </label>
                  <input
                    type="text"
                    name="heartRate"
                    value={newVisitData.heartRate}
                    onChange={handleNewVisitChange}
                    placeholder="72"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-2">
                    <Thermometer className="w-4 h-4 inline mr-1" />
                    Temp (°F)
                  </label>
                  <input
                    type="text"
                    name="temperature"
                    value={newVisitData.temperature}
                    onChange={handleNewVisitChange}
                    placeholder="98.6"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-2">
                    <Wind className="w-4 h-4 inline mr-1" />
                    RR (/min)
                  </label>
                  <input
                    type="text"
                    name="respiratoryRate"
                    value={newVisitData.respiratoryRate}
                    onChange={handleNewVisitChange}
                    placeholder="16"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-2">
                    <Droplets className="w-4 h-4 inline mr-1" />
                    SpO2 (%)
                  </label>
                  <input
                    type="text"
                    name="oxygenSaturation"
                    value={newVisitData.oxygenSaturation}
                    onChange={handleNewVisitChange}
                    placeholder="98"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-2">
                    <TrendingUp className="w-4 h-4 inline mr-1" />
                    Weight (lbs)
                  </label>
                  <input
                    type="text"
                    name="weight"
                    value={newVisitData.weight}
                    onChange={handleNewVisitChange}
                    placeholder="185"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Upload Reports */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Upload className="w-5 h-5 text-green-600" />
                  <h3 className="font-bold text-gray-800">Upload Reports/Documents</h3>
                </div>
                <label className="cursor-pointer flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm font-semibold">
                  <Upload className="w-4 h-4" />
                  Upload Files
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.png,.txt,.doc,.docx"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {uploadedFiles.length > 0 ? (
                <div className="space-y-2">
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-white p-3 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-medium text-gray-800">{file.name}</span>
                      </div>
                      <span className="text-xs text-gray-500">{file.type}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500 text-center py-4">
                  No files uploaded. Upload lab reports, prescriptions, or other medical documents.
                </p>
              )}
            </div>

            {/* Additional Notes */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Clinical Notes
              </label>
              <textarea
                name="additionalNotes"
                value={newVisitData.additionalNotes}
                onChange={handleNewVisitChange}
                rows="4"
                placeholder="Any additional observations, patient concerns, or relevant information..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateReport}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-4 rounded-lg hover:shadow-lg transition font-semibold text-lg"
            >
              <Brain className="w-6 h-6" />
              Generate AI Treatment Report
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}

        {/* Visit History */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Clock className="w-6 h-6 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-800">Visit History</h2>
            </div>
            <span className="text-sm text-gray-600">{visitHistory.length} visits</span>
          </div>

          <div className="space-y-6">
            {visitHistory.map((visit) => (
              <div key={visit.id} className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition">
                
                {/* Visit Header */}
                <div className="flex items-start justify-between mb-4 pb-4 border-b border-gray-200">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-800">{visit.type}</h3>
                      {visit.aiGenerated && (
                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                          <Brain className="w-3 h-3" />
                          AI Generated
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {visit.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {visit.doctor}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewReport(visit.id)}
                      className="p-2 hover:bg-blue-50 rounded-lg transition"
                      title="View Full Report"
                    >
                      <Eye className="w-5 h-5 text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleDownloadReport(visit.id)}
                      className="p-2 hover:bg-green-50 rounded-lg transition"
                      title="Download PDF"
                    >
                      <Download className="w-5 h-5 text-green-600" />
                    </button>
                  </div>
                </div>

                {/* Chief Complaint */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-5 h-5 text-red-600" />
                    <h4 className="font-semibold text-gray-800">Chief Complaint</h4>
                  </div>
                  <p className="text-gray-700 ml-7">{visit.chiefComplaint}</p>
                </div>

                {/* Vital Signs */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <Stethoscope className="w-5 h-5 text-green-600" />
                    Vital Signs
                  </h4>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Blood Pressure</p>
                      <p className="font-semibold text-gray-800">{visit.vitalSigns.bloodPressure}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Heart Rate</p>
                      <p className="font-semibold text-gray-800">{visit.vitalSigns.heartRate} bpm</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Temperature</p>
                      <p className="font-semibold text-gray-800">{visit.vitalSigns.temperature}°F</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Weight</p>
                      <p className="font-semibold text-gray-800">{visit.vitalSigns.weight}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 mb-1">SpO2</p>
                      <p className="font-semibold text-gray-800">{visit.vitalSigns.oxygenSaturation}</p>
                    </div>
                  </div>
                </div>

                {/* Diagnosis */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Diagnosis</h4>
                  <p className="text-gray-700 bg-blue-50 p-3 rounded-lg">{visit.diagnosis}</p>
                </div>

                {/* Current Medications */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Pill className="w-5 h-5 text-purple-600" />
                    <h4 className="font-semibold text-gray-800">Current Medications</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {visit.currentMedications.map((med, index) => (
                      <div key={index} className="flex items-start gap-2 bg-purple-50 p-3 rounded-lg">
                        <span className="text-purple-600 font-bold">•</span>
                        <span className="text-sm text-gray-700">{med}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Recommendations */}
                {visit.recommendations && (
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold text-gray-800">AI Recommendations</h4>
                    </div>
                    <ul className="space-y-2">
                      {visit.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                          <span className="text-purple-600 mt-1">✓</span>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Lab Results */}
                {visit.labResults && (
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-3">Lab Results</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {visit.labResults.map((lab, index) => (
                        <div key={index} className="bg-gray-50 p-3 rounded-lg">
                          <p className="text-xs text-gray-600 mb-1">{lab.test}</p>
                          <p className="font-semibold text-gray-800">{lab.value}</p>
                          <span className={`text-xs font-semibold ${
                            lab.status === 'normal' ? 'text-green-600' :
                            lab.status === 'elevated' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {lab.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Clinical Notes */}
                {visit.notes && (
                  <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-500">
                    <h4 className="font-semibold text-gray-800 mb-2">Clinical Notes</h4>
                    <p className="text-sm text-gray-700">{visit.notes}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}