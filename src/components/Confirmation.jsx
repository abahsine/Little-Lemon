import React from "react";
import { useNavigate } from "react-router-dom";

function Confirmation() {

  const navigate = useNavigate()
  const handleClick = ()=>{
    navigate('/')
  }
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full text-center">
        <h2 className="text-2xl font-bold text-green-600 mb-4">Réservation Confirmée !</h2>
        <p className="text-lg text-gray-700 mb-6">Votre réservation a été enregistrée avec succès.</p>
        <button
          onClick={handleClick}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none"
        >
          Retour à l'accueil
        </button>
      </div>
    </div>
  );
}

export default Confirmation;
