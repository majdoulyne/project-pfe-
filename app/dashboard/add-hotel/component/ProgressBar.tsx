import { steps } from "../constants";

export default function ProgressBar({
  step,
  completedSteps,
  setStep,
}: any) {
  return (
    <div className="flex mb-9 bg-white border border-blue-100 rounded-xl overflow-hidden">
      {steps.map((s, i) => (
        <div
          key={s}
          onClick={() => completedSteps.includes(i) && setStep(i)}
          className={`flex-1 text-center py-3 cursor-pointer border-r last:border-r-0
          
          ${
            i === step
              ? "bg-blue-600 text-white"
              : completedSteps.includes(i)
              ? "bg-blue-50 text-blue-600"
              : "text-slate-400"
          }
          
          `}
        >
          <div className="text-xs font-bold">{i + 1}</div>
          <div className="text-sm">{s}</div>
        </div>
      ))}
    </div>
  );
}