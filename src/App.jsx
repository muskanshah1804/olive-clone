import Navbar from "./components/Navbar";
import TrustBar from "./components/TrustBar";
import Hero from "./components/Hero";
import PhoneMockup from "./components/PhoneMockup";

function App() {
  return (
    <div className="bg-[#f6f6f2] min-h-screen">
      <Navbar />
      <TrustBar />
      <Hero />
      <PhoneMockup />
    </div>
  );
}

export default App;