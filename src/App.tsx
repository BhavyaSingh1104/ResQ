
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/stats";
import Features from "./components/features";
import MapsPreview from "./components/mappreview";
import DashboardPreview from "./components/dashboardpreview";
import LiveAlerts from "./components/LiveAlerts";
import EmergencyContacts from "./components/EmergencyContacts";
import ReportIncident from "./components/ReportIncident";
import AdminDashboard from "./components/AdminDashboard";

import Login from "./pages/login";
import Signup from "./pages/signup";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Stats />

      <section id="features" className="scroll-mt-24">
        <Features />
      </section>

      <MapsPreview />

      <section id="dashboard" className="scroll-mt-24">
        <DashboardPreview />
      </section>

      <LiveAlerts />

      <section id="contact" className="scroll-mt-24">
        <EmergencyContacts />
      </section>

      <section id="report" className="scroll-mt-24">
        <ReportIncident />
      </section>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
