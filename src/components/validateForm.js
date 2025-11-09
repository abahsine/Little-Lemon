export default function validateForm(step, formData) {
  const errors = {};

  if (step === 1) {
    if (!formData.date) errors.date = "La date n’est pas renseignée.";
    if (!formData.hour) errors.hour = "L’heure n’est pas renseignée.";
    if (!formData.personnes) errors.personnes = "Veuillez choisir le nombre de personnes.";
  }

  if (step === 2) {
    if (!formData.name) errors.name = "Le nom n’est pas renseigné.";
    if (!formData.mail) errors.mail = "L’adresse e-mail est obligatoire.";
    else if (!/\S+@\S+\.\S+/.test(formData.mail))
      errors.mail = "L’adresse e-mail n’est pas valide.";
    if (!formData.tel) errors.tel = "Le numéro de téléphone est requis.";
    else if (!/^[0-9\s+]{8,15}$/.test(formData.tel))
      errors.tel = "Le numéro de téléphone est invalide.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
