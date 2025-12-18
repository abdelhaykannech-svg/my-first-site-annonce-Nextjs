// app/annonces

import AnnonceList from "../components/AnnonceList/AnnonceList";


export default function AnnoncesPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="mx-auto max-w-screen-xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Titre avec la police Itim définie en CSS global */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
            Nos dernières <span className="text-primary">annonces</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-md mx-auto">
            Découvrez une sélection d'objets uniques choisis par notre communauté.
          </p>
        </header>

        {/* Appel de la liste d'annonces */}
        <AnnonceList />
      </div>
    </div>
  );
}
