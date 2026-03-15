export default function PhotosStep({
  images,
  setImages,
}: any) {

  function addImage(file: File, index: number) {
    const url = URL.createObjectURL(file);

    setImages((prev: any[]) => {
      const updated = [...prev];
      updated[index] = url;
      return updated;
    });
  }

  function addMoreSlot() {
    setImages((prev: any[]) => [...prev, null]);
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-blue-900 mb-6">
        Ajouter les images de l&apos;hôtel
      </h2>

      <div className="grid grid-cols-3 gap-4 mb-6">

        {images.map((img: any, i: number) => (
          <label
            key={i}
            className="aspect-video border-2 border-dashed border-blue-200 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden"
          >

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) =>
                e.target.files &&
                addImage(e.target.files[0], i)
              }
            />

            {img ? (
              <img
                src={img}
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-slate-400 text-2xl">+</span>
            )}

          </label>
        ))}

      </div>

      <div className="text-center">
        <button
          onClick={addMoreSlot}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-semibold"
        >
          + Ajouter plus
        </button>
      </div>
    </div>
  );
}