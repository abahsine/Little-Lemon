export default function DateBooking({ handleChange, value,error }) {
  return (
    <div className="flex flex-col">
      <label
        htmlFor="date"
        className="text-sm font-semibold text-gray-700 mb-1"
      >
        Date de réservation
      </label>
      <input
        className="border border-amber-400 bg-amber-100 rounded-lg py-2 px-4 w-full focus:ring-2 focus:ring-amber-400 focus:outline-none"
        type="date"
        name="date"
        id="date"
        value={value}
        onChange={handleChange}
      />
       {error && <p className="text-red-700 text-sm mt-1">{error}</p>}
    </div>
  );
}
