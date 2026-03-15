"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "./component/ProgressBar";
import InfoStep from "./component/steps/InfoStep";
import NavigationButtons from "./component/NavigationButtons";
import LocationStep from "./component/steps/LocationStep";
import RulesStep from "./component/steps/RulesStep";
import AmenitiesStep from "./component/steps/AmenitiesStep";
import PhotosStep from "./component/steps/PhotosStep";



export default function Page() {

  const router = useRouter();

  const [step,setStep] = useState(0);
  const [completedSteps,setCompletedSteps] = useState<number[]>([]);

  const [hotelInfo,setHotelInfo] = useState({
    name:"",
    stars:1,
    capacity:0,
    environment:""
  });

  const [location,setLocation] = useState({
    country:"",
    address:"",
    city:"",
    postal:0
  });

  const [rules,setRules] = useState({
    children:"yes",
    pets:"no",
    pmr:"yes"
  });

  const [selectedAmenities,setSelectedAmenities] = useState<string[]>([]);

  const [languages,setLanguages] = useState<string[]>([
    "Arabe","Français"
  ]);

  const [images,setImages] = useState<any[]>(Array(6).fill(null));

  const [errors, setErrors] = useState<any>({});

  const validateStep = (step: number) => {
    const newErrors: any = {};
    switch(step) {
      case 0:
        if (!hotelInfo.name.trim()) newErrors.name = true;
        if (!hotelInfo.capacity || hotelInfo.capacity <= 0) newErrors.capacity = true;
        if (!hotelInfo.environment) newErrors.environment = true;
        break;
      case 1:
        if (!location.country.trim()) newErrors.country = true;
        if (!location.address.trim()) newErrors.address = true;
        if (!location.city.trim()) newErrors.city = true;
        if (!location.postal || location.postal <= 0) newErrors.postal = true;
        break;
      case 2:
        // rules always valid
        break;
      case 3:
        if (selectedAmenities.length === 0) newErrors.amenities = true;
        break;
      case 4:
        if (!images.some(img => img !== null)) newErrors.images = true;
        break;
      case 5:
        // summary always valid
        break;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return (

    <div>

      <h1 className="text-3xl font-bold text-blue-900 mb-8">
        Ajouter votre Hotel
      </h1>

      <ProgressBar
        step={step}
        setStep={setStep}
        completedSteps={completedSteps}
      />

      <div className="bg-white border border-blue-100 rounded-xl p-10 max-w-2xl mx-auto">

        {step===0 && (
          <InfoStep
            hotelInfo={hotelInfo}
            setHotelInfo={setHotelInfo}
            errors={errors}
          />
        )}

        {step===1 && (
          <LocationStep
            location={location}
            setLocation={setLocation}
            errors={errors}
          />
        )}

        {step===2 && (
          <RulesStep
            rules={rules}
            setRules={setRules}
          />
        )}

        {step===3 && (
          <AmenitiesStep
            selectedAmenities={selectedAmenities}
            setSelectedAmenities={setSelectedAmenities}
            errors={errors}
          />
        )}

        

        {step===4 && (
          <PhotosStep
            images={images}
            setImages={setImages}
            errors={errors}
          />
        )}

        {step===5 && (
          <div>
            <h2 className="text-2xl font-bold text-blue-900 mb-6">Résumé de votre Hotel</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">Informations</h3>
                <p>Nom: {hotelInfo.name}</p>
                <p>Étoiles: {hotelInfo.stars}</p>
                <p>Capacité: {hotelInfo.capacity} chambres</p>
                <p>Environnement: {hotelInfo.environment}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Localisation</h3>
                <p>Pays: {location.country}</p>
                <p>Adresse: {location.address}</p>
                <p>Ville: {location.city}</p>
                <p>Code Postal: {location.postal}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Règles</h3>
                <p>Enfants: {rules.children === 'yes' ? 'Acceptés' : 'Non acceptés'}</p>
                <p>Animaux: {rules.pets === 'yes' ? 'Acceptés' : 'Non acceptés'}</p>
                <p>PMR: {rules.pmr === 'yes' ? 'Acceptés' : 'Non acceptés'}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Équipements</h3>
                <p>{selectedAmenities.join(', ')}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Langues</h3>
                <p>{languages.join(', ')}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Photos</h3>
                <p>{images.filter(img => img).length} photo(s) ajoutée(s)</p>
              </div>
            </div>
          </div>
        )}

        <NavigationButtons
          step={step}
          setStep={setStep}
          router={router}
          setCompletedSteps={setCompletedSteps}
          validateStep={validateStep}
        />

      </div>

    </div>

  );
}