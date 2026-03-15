"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [lang, setLang] = useState<"en" | "fr">("en");
  const [showModal, setShowModal] = useState(false);

  const labels = {
    en: {
      profile: "Profile",
      signout: "Sign Out",
      confirm: "Are you sure you want to sign out?",
      yes: "Yes, sign out",
      no: "Cancel",
    },
    fr: {
      profile: "Profil",
      signout: "Déconnexion",
      confirm: "Voulez-vous vraiment vous déconnecter ?",
      yes: "Oui, déconnecter",
      no: "Annuler",
    },
  };

  const toggleLang = () => setLang(lang === "en" ? "fr" : "en");

  const handleSignOut = () => {
    router.push("/"); // redirect to homepage
  };

  return (
    <>
      {/* Navbar */}
      <nav className="w-full sticky top-0 z-40 bg-base-100/80 backdrop-blur-md border-b border-base-300 shadow-sm">
        <div className="px-6 py-3 flex justify-end items-center">

         
          {/* Right: Links + Controls */}
          <div className="flex items-center gap-1">
            {/* Nav Links */}
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-lg text-sm font-medium text-base-content/70 hover:text-base-content hover:bg-base-200 transition-all duration-200"
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard/profile"
              className="px-4 py-2 rounded-lg text-sm font-medium text-base-content/70 hover:text-base-content hover:bg-base-200 transition-all duration-200"
            >
              {labels[lang].profile}
            </Link>

            <div className="w-px h-5 bg-base-300 mx-1" />

            {/* Sign Out Button */}
            <button
              onClick={() => setShowModal(true)}
              className="px-4 py-2 rounded-lg text-sm font-medium text-error/80 hover:text-error hover:bg-error/10 transition-all duration-200"
            >
              {labels[lang].signout}
            </button>

            <div className="w-px h-5 bg-base-300 mx-1" />

            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold bg-base-200 hover:bg-base-300 text-base-content transition-all duration-200 border border-base-300"
              title="Toggle language"
            >
              {lang === "en" ? "FR" : "EN"}
            </button>
            
           
          </div>
        </div>
      </nav>

      {/* Sign Out Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-base-100 border border-base-300 p-8 rounded-2xl shadow-2xl w-full max-w-sm text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Icon */}
            <div className="w-14 h-14 rounded-full bg-error/10 flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7 text-error" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </div>

            <p className="text-base font-semibold text-base-content mb-2">{labels[lang].confirm}</p>
            <p className="text-sm text-base-content/50 mb-6">You will be redirected to the homepage.</p>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 btn btn-ghost border border-base-300"
              >
                {labels[lang].no}
              </button>
              <button
                onClick={() => { handleSignOut(); setShowModal(false); }}
                className="flex-1 btn btn-error"
              >
                {labels[lang].yes}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}