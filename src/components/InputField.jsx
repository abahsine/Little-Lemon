export default function InputField({ name, label, value, handleChange, type = "text", error }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={name} className="text-sm font-semibold text-gray-700 mb-1">
        {label}
      </label>
      <input
        className="border border-amber-400 bg-amber-100 rounded-lg py-2 px-4 w-full focus:ring-2 focus:ring-amber-400 focus:outline-none"
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={handleChange}
        placeholder={"Veuillez rentrer votre " + name}
      />
      {error && <p className="text-red-700 text-sm mt-1">{error}</p>}
    </div>
  );
}
