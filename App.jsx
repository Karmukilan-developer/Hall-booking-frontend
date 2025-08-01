import { useState } from "react";
import Home from "./components/Home";
import HallSelection from "./components/HallSelection";
import BookingForm from "./components/BookingForm";
import "./App.css";

function App() {
  const [step, setStep] = useState("home");
  const [selectedHall, setSelectedHall] = useState(null);

  return (
    <div className="app">
      {step === "home" && <Home onBook={() => setStep("select")} />}
      {step === "select" && (
        <HallSelection
          onSelect={(hall) => {
            setSelectedHall(hall);
            setStep("form");
          }}
        />
      )}
      {step === "form" && <BookingForm hall={selectedHall} />}
    </div>
  );
}

export default App;
