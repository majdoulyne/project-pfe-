import Field from "../Field";

export default function InfoStep({
  hotelInfo,
  setHotelInfo,
  errors,
}: any) {
  return (
    <div>
      <Field label="Nom de l'hotel">
        <input
          value={hotelInfo.name}
          onChange={(e) =>
            setHotelInfo({ ...hotelInfo, name: e.target.value })
          }
          className={`w-full p-3 border rounded-lg bg-blue-50 ${errors.name ? 'border-red-500' : 'border-blue-100'}`}
          placeholder="Grand Hotel Tunis"
          required
        />
      </Field>

      <Field label="Combien d'étoiles possède cet hotel">
        {[1,2,3,4,5].map((n)=>(
          <label key={n} className="flex gap-2 items-center mb-2">
            <input
              type="radio"
              checked={hotelInfo.stars===n}
              onChange={()=>setHotelInfo({...hotelInfo,stars:n})}
            />
            {"⭐".repeat(n)}
          </label>
        ))}
      </Field>

      <Field label="Capacité">
        <input
          type="number"
          value={hotelInfo.capacity || ""}
          onChange={(e)=>
            setHotelInfo({...hotelInfo,capacity: Number(e.target.value) || 0})
          }
          className={`w-full p-3 border rounded-lg bg-blue-50 ${errors.capacity ? 'border-red-500' : 'border-blue-100'}`}
          required
        />
      </Field>

      <Field label="Environnement">
        <select
          value={hotelInfo.environment}
          onChange={(e)=>
            setHotelInfo({...hotelInfo,environment:e.target.value})
          }
          className={`w-full p-3 border rounded-lg bg-blue-50 ${errors.environment ? 'border-red-500' : 'border-blue-100'}`}
          required
        >
          <option value="">Choisir</option>
          <option>Urbain</option>
          <option>Balnéaire</option>
          <option>Montagne</option>
          <option>Désert</option>
          <option>Rural</option>
        </select>
      </Field>
    </div>
  );
}