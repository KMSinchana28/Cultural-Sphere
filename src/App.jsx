import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./components/Explore";
import Trip from "./pages/Trip";
import CulturalInsights from "./pages/CulturalInsights";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/country/:country/:city/trip" element={<Trip />} />
        <Route path="/country/:country/:city/cultural-insights" element={<CulturalInsights />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
