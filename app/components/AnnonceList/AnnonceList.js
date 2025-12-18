// components/AnnonceList
import { annonces } from '../../data/annonces';
import AnnonceCard from '../AnnonceCard/AnnonceCard';

export default function AnnonceList() {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {annonces.map((annonce) => (
        <AnnonceCard key={annonce.id} annonce={annonce} />
      ))}
    </div>
  );
}
