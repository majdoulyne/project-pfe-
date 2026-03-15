export default function StepHeader({
  title,
}: {
  title: string;
}) {
  return (
    <h2 className="font-bold text-xl text-blue-900 mb-6">
      {title}
    </h2>
  );
}