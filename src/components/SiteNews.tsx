import React from "react";

export default function SiteNews() {
  const isFR = typeof window !== "undefined" && (window.location.pathname.startsWith("/fr") || window.location.hash.includes("/fr/"));
  const L = {
    updates: isFR ? "Mises à jour du site" : "Site updates",
    news: isFR ? "nouvelles du site" : "Site news",
    date: "October 20th, 2025",
    launch: isFR ? "Lancement de la V1 de Whole Teacher Whole Student." : "The launch of V1 of Whole Teacher Whole Student.",
    more: isFR ? "Pour plus de mises à jour, visitez" : "For more updates visit",
  } as const;

  return (
    <div className="bg-white min-h-screen p-6">
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold text-[#1877F2] mb-6">{L.updates}</h1>

        <section className="border rounded-md p-4 bg-white">
          <h2 className="text-xl font-semibold text-blue-900">{L.news}</h2>
          <p className="text-sm text-gray-600 mt-1">{L.date}</p>
          <p className="mt-2 text-gray-800">
            {L.launch}
          </p>
          <p className="mt-2 text-gray-800">
            {L.more} {" "}
            <a
              href="https://blog.wtws.space/"
              target="_blank"
              rel="noreferrer"
              className="text-[#1877F2] underline"
            >
              https://blog.wtws.space/
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}