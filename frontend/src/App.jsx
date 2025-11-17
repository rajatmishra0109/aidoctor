import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "../src/pages/landing.jsx";
import Login from "../src/pages/login.jsx";
import Signup from "../src/pages/signup.jsx";
import Dashboard from "../src/pages/dashboard.jsx";
import AddPatient from "../src/pages/addPatient.jsx";
import PatientList from "../src/pages/patientList.jsx";
import TreatmentInput from "./pages/quicktreatmentinput.jsx";
import QuickAIGeneration from "../src/pages/quicktreatmentGeneration.jsx";
import PatientDetail from "./pages/ai-treatment-generation.jsx";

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
        <Route path="/quick-treatment-input" element={<TreatmentInput />} />
        <Route path="/quick-treatment-generation" element={<QuickAIGeneration />} />
        <Route path="/ai-treatment-generation/:id" element={<PatientDetail />} />
      </Routes>
      </BrowserRouter>
  );
}
