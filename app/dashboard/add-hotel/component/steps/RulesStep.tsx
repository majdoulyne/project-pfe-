import Field from "../Field";

export default function RulesStep({
  rules,
  setRules,
}: any) {

  const questions = [
    { key: "children", label: "Acceptez-vous les enfants ?" },
    { key: "pets", label: "Acceptez-vous les animaux domestiques ?" },
    { key: "pmr", label: "Acceptez-vous les Personnes à Mobilité Réduite ?" },
  ];

  return (
    <div>
      <h2 className="text-xl font-bold text-blue-900 mb-6">
        Règles et Restrictions
      </h2>

      {questions.map((q) => (
        <Field key={q.key} label={q.label}>
          <div className="flex flex-col gap-2">

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={rules[q.key] === "yes"}
                onChange={() =>
                  setRules({ ...rules, [q.key]: "yes" })
                }
              />
              Oui
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={rules[q.key] === "no"}
                onChange={() =>
                  setRules({ ...rules, [q.key]: "no" })
                }
              />
              Non
            </label>

          </div>
        </Field>
      ))}
    </div>
  );
}