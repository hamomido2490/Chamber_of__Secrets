import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";
import About from "./pages/About";
import Admin from "./pages/Admin";
import DailyPrediction from "./components/DailyPrediction";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/results" element={<Results />} />
        <Route path="/about" element={<About />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/prediction" element={<DailyPrediction />} />
        {/* صفحة هبوط بديلة */}
        <Route path="/landing" element={<LandingPage onStart={() => window.location.href = '/'} />} />
      </Routes>
    </Router>
  );
}

export default App;