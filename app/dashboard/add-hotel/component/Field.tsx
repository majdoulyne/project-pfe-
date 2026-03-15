export default function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-5">
      <label className="block text-xs font-semibold text-slate-500 uppercase mb-2 tracking-wider">
        {label}
      </label>

      {children}
    </div>
  );
}