import { useState } from "react";
import { BiArrowFromLeft, BiArrowFromRight } from "react-icons/bi";
import DateBooking from "./DateBooking";
import GenerateHoursSelected from "./GenerateHoursSelected";
import Personnes from "./Personnes";
import InputField from "./InputField";
import ButtonForm from "./ButtonForm";
import validateForm from "./validateForm";
import { fetchAPI,submitAPI } from "../api"; // ✅ ajoute l'import
import { useNavigate } from "react-router-dom";


export default function ReservationForm({date,setDate,setIsConfirmed,isConfirmed}) {
  const navigate = useNavigate()
  
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    date: date,
    hour: "",
    personnes: "",
    name: "",
    tel: "",
    mail: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) =>{
    setData({ ...data, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    if(e.target.name==='date' )setDate(new Date(e.target.value) )

  };

  const handleForm = (e) => {
    e.preventDefault();

    const { valid, errors } = validateForm(step, data);
    if (!valid) return setErrors(errors);

    if (step === 1) setStep(2);
    else {
      const confirme  = submitAPI(data)
      setIsConfirmed(confirme)
      
      navigate('/Confirmation')
      alert("Votre réservation a été enregistrée avec succès !");

      setStep(0);
      
    }
  };

  return (
    <>
      {step === 1 && (
        <section>
          <h2 className="text-2xl font-bold text-[#1E0F1C] text-center mb-4">
            Réservation 🍋
          </h2>
          <form
            onSubmit={handleForm}
            className="bg-[#FFF9E6] shadow-md rounded-2xl p-8 w-full max-w-md mx-auto space-y-6"
          >
            <DateBooking
              handleChange={handleChange}
              value={data.date}
              error={errors.date}
            />
            <GenerateHoursSelected
              handleChange={handleChange}
              value={data.hour}
              error={errors.hour}
            />
            <Personnes
              handleChange={handleChange}
              value={data.personnes}
              error={errors.personnes}
            />

            <ButtonForm label="Suivant" handleClick={handleForm}>
              <BiArrowFromLeft className="text-xl" />
            </ButtonForm>
          </form>
        </section>
      )}

      {step === 2 && (
        <section>
          <h2 className="text-2xl font-bold text-[#1E0F1C] text-center mb-4">
            Informations personnelles 🍋
          </h2>
          <form
            onSubmit={handleForm}
            className="bg-[#FFF9E6] shadow-md rounded-2xl p-8 w-full max-w-md mx-auto space-y-6"
          >
            <InputField
              name="name"
              label="Nom"
              handleChange={handleChange}
              value={data.name}
              error={errors.name}
            />
            <InputField
              name="tel"
              label="Téléphone"
              type="tel"
              handleChange={handleChange}
              value={data.tel}
              error={errors.tel}
            />
            <InputField
              name="mail"
              label="Email"
              type="email"
              handleChange={handleChange}
              value={data.mail}
              error={errors.mail}
            />

            <div className="flex flex-row-reverse gap-5">
              <ButtonForm handleClick={handleForm} label="Réserver">
                <BiArrowFromLeft className="text-3xl" />
              </ButtonForm>

              <ButtonForm
                handleClick={() => setStep(1)}
                label="Retour"
                style="flex-row-reverse"
              >
                <BiArrowFromRight className="text-3xl" />
              </ButtonForm>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
