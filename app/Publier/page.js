// PublierPage.js

import AnnonceForm from "../components/AnnonceForm/AnnonceForm";


export default function PublierPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* En-tête de la page */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-800">Publier une nouvelle annonce</h1>
            <p className="text-gray-600 mt-2">Remplissez les informations ci-dessous pour mettre votre objet en vente.</p>
          </div>

          {/* Conteneur du formulaire */}
          <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
            <AnnonceForm />
          </div>

          <p className="text-center text-gray-400 text-sm mt-6">
            En publiant, vous acceptez nos conditions générales de vente.
          </p>
        </div>
      </div>
    </div>
  );
}
