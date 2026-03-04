import { Routes, Route } from "react-router-dom";
import Landing from "./Pages/Landing";
import Pricing from "./Pages/Pricing";
import Resources from "./Pages/Resources";
import About from "./Pages/About";
import StartFree from "./Pages/StartFree";
import LogoPage from "./Pages/LogoPage";
import Footer from "./Components/Footer";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/about" element={<About />} />
        <Route path="/start-free" element={<StartFree />} />
        <Route path="/logopage" element={<LogoPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;