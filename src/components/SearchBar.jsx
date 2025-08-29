export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form
      className="flex gap-2 mb-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <input
        type="text"
        className="border rounded px-3 py-2 w-full"
        placeholder="Enter city name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Search
      </button>
    </form>
  );
}
