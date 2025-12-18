"use client"; // Nécessaire pour le bouton avec alert()

export default function DetailsAnnonceCard({ annonce }) {
  const handleCommander = () => alert("Commande confirmée");

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl overflow-hidden flex flex-col md:flex-row">
      <img src={annonce.image} alt={annonce.nom} className="w-full md:w-1/2 object-cover h-80" />
      <div className="p-8 flex flex-col justify-between">
        <div>
          <p className="text-blue-500 font-bold uppercase text-xs tracking-widest">{annonce.categorie}</p>
          <h1 className="text-3xl font-bold text-gray-800 mt-2">{annonce.nom}</h1>
          <p className="text-gray-600 mt-4">{annonce.description}</p>
          <p className="text-4xl font-extrabold text-green-600 mt-6">{annonce.prix} €</p>
        </div>
        <button 
          onClick={handleCommander}
          className="mt-8 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition"
        >
          Commander
        </button>
      </div>
    </div>
  );
}
