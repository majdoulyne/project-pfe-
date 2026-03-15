import Field from "../Field";

export default function LocationStep({
  location,
  setLocation,
  errors,
}: any) {
  return (
    <div>
      <Field label="Pays / Région">
        <input
          value={location.country}
          onChange={(e) =>
            setLocation({ ...location, country: e.target.value })
          }
          placeholder="Ex: Tunisie"
          className={`w-full p-3 border rounded-lg bg-blue-50 focus:outline-none ${errors.country ? 'border-red-500' : 'border-blue-100'}`}
          required
        />
      </Field>

      <Field label="Adresse exacte">
        <input
          value={location.address}
          onChange={(e) =>
            setLocation({ ...location, address: e.target.value })
          }
          placeholder="15 Avenue Habib Bourguiba"
          className={`w-full p-3 border rounded-lg bg-blue-50 ${errors.address ? 'border-red-500' : 'border-blue-100'}`}
          required
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Ville">
          <input
            value={location.city}
            onChange={(e) =>
              setLocation({ ...location, city: e.target.value })
            }
            placeholder="Tunis"
            className={`w-full p-3 border rounded-lg bg-blue-50 ${errors.city ? 'border-red-500' : 'border-blue-100'}`}
            required
          />
        </Field>

        <Field label="Code Postal">
          <input
            type="number"
            value={location.postal || ""}
            onChange={(e) =>
              setLocation({ ...location, postal: Number(e.target.value) || 0 })
            }
            placeholder="1000"
            className={`w-full p-3 border rounded-lg bg-blue-50 ${errors.postal ? 'border-red-500' : 'border-blue-100'}`}
            required
          />
        </Field>
      </div>
    </div>
  );
}