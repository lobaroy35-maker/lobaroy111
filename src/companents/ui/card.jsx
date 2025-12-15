export function Card({ children }) {
  return (
    <div className="p-6 rounded-2xl shadow bg-white text-black dark:bg-slate-800 dark:text-white">
      {children}
    </div>
  );
}

export function CardContent({ children }) {
  return <div className="mt-2">{children}</div>;
}
