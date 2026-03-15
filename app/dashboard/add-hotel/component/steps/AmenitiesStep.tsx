import { amenities } from "../../constants";

export default function AmenitiesStep({
  selectedAmenities,
  setSelectedAmenities,
}: any) {

  function toggleAmenity(item: string) {
    setSelectedAmenities((prev: string[]) =>
      prev.includes(item)
        ? prev.filter((a) => a !== item)
        : [...prev, item]
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-blue-900 mb-6">
        Quels Équipements Possède cet hôtel ?
      </h2>

      {Object.entries(amenities).map(([category, items]) => (
        <div key={category} className="mb-6">

          <h3 className="font-semibold text-blue-600 mb-2">
            {category}
          </h3>

          {items.map((item) => (
            <label
              key={item}
              className="flex items-center gap-2 mb-2 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedAmenities.includes(item)}
                onChange={() => toggleAmenity(item)}
              />
              {item}
            </label>
          ))}

        </div>
      ))}
    </div>
  );
}