import React from "react";

export default function About() {
  const isFR = typeof window !== "undefined" && window.location.hash.includes("/fr/");

  const intro = isFR
    ? "Un enseignant doit se souvenir de mille informations."
    : "A teacher has to remember 1000 pieces of information.";
  const bodyEl = isFR ? (
    <>
      {"J'ai créé Whole Teacher Whole Student pour rester organisé pendant mon stage et aussi pour l'utiliser tout au long de ma carrière d'enseignant. WTWS est une application de stockage local, ce qui signifie que toutes les données sont stockées hors ligne sur votre ordinateur. Pour savoir ce que cela signifie, visitez "}
      <a
        href={isFR ? "#/fr/data-management" : "#/data-management"}
        className="underline hover:text-blue-300"
      >
        Gestion des Données
      </a>
      {". J'espère que cette application vous aidera à rester organisé, à prendre bien soin de vous, et à planifier des leçons que les élèves adoreront. Bon enseignement ! -- Carol Barrett"}
    </>
  ) : (
    <>
      {"I created Whole Teacher Whole Student to stay organized during my practium and also to have it to use during my teaching career. WTWS is a local storage app, meaning all data is stored offline on your computer. To find out what that means visit "}
      <a
        href={isFR ? "#/fr/data-management" : "#/data-management"}
        className="underline hover:text-blue-300"
      >
        Data Management
      </a>
      {". I hope this app helps you to stay organized, take good care of yourself, and plan lessons that students will love. Happy Teaching!  --  Carol Barrett"}
    </>
  );

  return (
    <div className="bg-white min-h-screen p-6">
      <h1 className="text-3xl md:text-4xl font-bold text-[#1877F2] mb-4">{intro}</h1>
      <img
        src="https://res.cloudinary.com/dufyzcc72/image/upload/v1760760279/How_to_stay_organized_as_a_teacher_q6vofl.jpg"
        alt={isFR ? "Rester organisé en tant qu'enseignant" : "How to stay organized as a teacher"}
        className="w-full h-auto md:max-h-[90vh] rounded-md mb-4"
      />
      <p className="text-gray-700 leading-relaxed text-left">{bodyEl}</p>

    </div>
  );
}