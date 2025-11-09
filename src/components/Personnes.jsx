export default function Personnes({ handleChange, value,error }) {
  return (
    <fieldset
      className="border border-amber-300 rounded-lg p-4"
      name="personnes"
      value={value}
      onChange={handleChange}
    >
      <legend className="font-semibold text-gray-700 text-sm">
        Combien de personnes ?
      </legend>
      <div className="mt-3 space-y-2">
        {[1, 2, 4].map((num) => (
          <label key={num} className="flex items-center gap-2 text-gray-700">
            <input type="radio" name="personnes" value={num} /> {num} personne
            {num > 1 && "s"}
          </label>
        ))}
      </div>
       {error && <p className="text-red-700 text-sm mt-1">{error}</p>}
    </fieldset>
  );
}
