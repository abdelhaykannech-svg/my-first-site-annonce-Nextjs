// InscriptionPage.jsx

import InscriptionForm from "../components/InscriptionForm/InscriptionForm";


export default function InscriptionPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900">
            Créer un compte
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Rejoignez-nous pour publier vos propres annonces
          </p>
        </div>

        {/* Appel du composant formulaire */}
        <InscriptionForm />
        
        <div className="mt-6 text-center text-xs text-gray-500">
          Déjà inscrit ? <a href="/connexion" className="text-blue-600 hover:underline">Connectez-vous</a>
        </div>
      </div>
    </div>
  );
}
