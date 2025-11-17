import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "../src/pages/landing.jsx";
import Login from "../src/pages/login.jsx";
import Signup from "../src/pages/signup.jsx";
import Dashboard from "../src/pages/dashboard.jsx";
import AddPatient from "../src/pages/addPatient.jsx";
import PatientList from "../src/pages/patientList.jsx";
import TreatmentInput from "../src/pages/treatment.jsx";
import AIGeneration from "../src/pages/aiGeneration.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-patient" element={<AddPatient />} />
        <Route path="/patients" element={<PatientList />} />
        <Route path="/treatment-input" element={<TreatmentInput />} />
        <Route path="/ai-generation" element={<AIGeneration />} />
      </Routes>
      </BrowserRouter>
  );
}
