export function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-5 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
    >
      {children}
    </button>
  );
}
