/*import DetailsAnnonceCard from '../../components/DetailsAnnonceCard/DetailsAnnonceCard';

export default async function Page({ params }) {
  const { id } = await params;

  // On appelle la nouvelle route API
  // Note: Utilisez une URL absolue en développement
  const res = await fetch(`http://localhost:3000/api/annonces/${id}`, {
    cache: 'no-store' // Pour toujours avoir les données fraîches en 2025
  });

  if (!res.ok) {
    return <div className="text-center py-20 text-red-500 font-bold">Erreur : Annonce introuvable.</div>;
  }

  const annonce = await res.json();

  return (
    <div className="container mx-auto py-10">
      {/* On passe l'objet annonce récupéré de l'API au composant de détails *///}
 /*     <DetailsAnnonceCard annonce={annonce} />
    </div>
  );
}*/

//autre methode pourvercel deploiment
// ✅ Importez directement vos données depuis le fichier source
import { annonces } from '../../api/annonces/[id]/route'; // Ajustez le chemin si nécessaire
import DetailsAnnonceCard from '../../components/DetailsAnnonceCard/DetailsAnnonceCard';

export default async function Page({ params }) {
  // ✅ En Next.js 15, 'params' DOIT être attendu avec await
  const resolvedParams = await params;
  const id = resolvedParams.id;

  // ✅ Accès direct aux données (pas de fetch vers localhost)
  const annonce = annonces.find((a) => a.id === parseInt(id));

  if (!annonce) {
    return <div className="p-10 text-center text-red-500">Annonce non trouvée.</div>;
  }

  return (
    <div className="container mx-auto py-10">
      <DetailsAnnonceCard annonce={annonce} />
    </div>
  );
}
