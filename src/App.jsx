import "./App.css";
import { SnackbarProvider } from "notistack";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { TooltipProvider } from "@/Components/ui/tooltip";

import Header from "./Components/Header";
import Home from "./Components/Banner";
import About from "./Components/About";
import Expertise from "./Components/Expertise";
import Footer from "./Components/Footer";
import Contact from "./Components/Contact";
import ProjectSection from "./Components/Projects";
import Experience from "./Components/Experience";
import Archieve from "./Components/Archieve";
import Certificate from "./Components/Certificate";
import AdminLogin from "./Components/AdminLogin";
import AdminDashboard from "./Components/AdminDashboard";
import VisitorPrompt from "./Components/VisitorPrompt";

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <VisitorPrompt />
      <Header />
      <main>
        <Home />
        <About />
        <ProjectSection />
        <Expertise />
        <Experience />
        <Archieve />
        <Certificate />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <TooltipProvider delayDuration={200}>
      <SnackbarProvider
        maxSnack={3}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Router>
          <Routes>
            <Route path="/" element={<Portfolio />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </Router>
      </SnackbarProvider>
    </TooltipProvider>
  );
}

export default App;
