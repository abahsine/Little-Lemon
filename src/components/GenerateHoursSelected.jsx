import { useContext, useEffect } from "react";
import { FaClock } from "react-icons/fa";
import { TimesContext } from "../App";

export default function GenerateHoursSelected({ handleChange, value,error }) {

  const { availableTimes, updateTimes } = useContext(TimesContext)

  return (
    <div className="flex flex-col">
      <label htmlFor="hour" className="text-sm font-semibold text-gray-700 mb-1">
        Heure de réservation
      </label>
      <div className="flex items-center border border-amber-400 bg-amber-100 rounded-lg py-2 px-3 w-full focus-within:ring-2 focus-within:ring-amber-400">
        <select
          className="bg-transparent w-full outline-none"
          id="hour"
          name="hour"
          onChange={handleChange}
          value={value}
        >
          <option value="">Sélectionnez une plage horaire</option>
          {availableTimes.map((hour, index) => (
            <option key={index} value={hour}>
              {hour}
            </option>
          ))}
        </select>
        <FaClock className="text-amber-600 text-xl" />
      </div>
       {error && <p className="text-red-700 text-sm mt-1">{error}</p>}
    </div>
  );
}


