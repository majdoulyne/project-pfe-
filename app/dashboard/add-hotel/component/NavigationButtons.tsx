import { toast } from 'react-toastify';

export default function NavigationButtons({
  step,
  setStep,
  router,
  setCompletedSteps,
  validateStep,
}: any) {
  return (
    <div className="flex justify-between mt-8">

      <button
        onClick={() =>
          step > 0 ? setStep(step - 1) : router.push("/dashboard")
        }
        className="px-6 py-3 border border-blue-200 rounded-lg text-blue-600 font-semibold"
      >
        ← {step === 0 ? "Retour" : "Précédent"}
      </button>

      <button
        onClick={() => {
          if (step === 5) {
            // Submit the hotel data
            toast.success("Hotel ajouté avec succès!");
            router.push("/dashboard");
            return;
          }
          if (!validateStep(step)) {
            return;
          }
          setCompletedSteps((prev: number[]) => [
            ...new Set([...prev, step]),
          ]);
          setStep((s: number) => s + 1);
        }}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold"
      >
        {step === 5 ? "Confirmer" : "Continuer →"}
      </button>
    </div>
  );
}