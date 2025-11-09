import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Specialites from "./components/Specialites";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";
import About from "./components/About";
import BookingForm from "./components/BookingForm";
import Confirmation from "./components/Confirmation";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { createContext, useState, useEffect } from "react";
import { fetchAPI } from "./api"; // ✅ ajoute l'import

export const TimesContext = createContext();

function App() {
  const [date, setDate] = useState(new Date());
  const [availableTimes, setAvailableTimes] = useState([]);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleCloseConfirmation = () => {
    setIsConfirmed(false); // Fermer la confirmation
  };

  // Fonction pour mettre à jour les heures
  const updateTimes = (newDate) => {
    const times = fetchAPI(newDate);
    setAvailableTimes(times);
    setDate(newDate);
  };

  // Charger les heures disponibles quand la date change
  useEffect(() => {
    const times = fetchAPI(date);
    setAvailableTimes(times);
  }, [date]);

  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/specialitées" element={<Specialites />} />
        <Route path="/A propos" element={<About />} />
        <Route path="/Reviews" element={<Reviews />} />
        <Route
          path="/Reserver"
          element={
            <TimesContext.Provider value={{ availableTimes, updateTimes }}>
              <BookingForm
              date={date}
              setDate={setDate}
              setIsConfirmed={setIsConfirmed}
              isConfirmed={isConfirmed}
              />
            </TimesContext.Provider>
          }
        />

        <Route path="/Confirmation" element = {<Confirmation />} />
      </Routes>
    
      <Footer />
    </Router>
  );
}

export default App;
