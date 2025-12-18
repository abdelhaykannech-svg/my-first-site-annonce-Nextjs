// components/AnnonceCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import DetailsAnnonceCard from '../DetailsAnnonceCard/DetailsAnnonceCard';

export default function AnnonceCard({ annonce }) {
  return (
    <div className="group block overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition">
      <div className="relative h-64 w-full">
        <img
          src={annonce.image}
          alt={annonce.nom}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-4">
        <span className="inline-block bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600 rounded-full mb-2">
          {annonce.categorie}
        </span>

        <h3 className="text-lg font-bold text-gray-900 font-sans group-hover:text-primary">
          {annonce.nom}
        </h3>

        <div className="mt-2 flex items-center justify-between">
          <p className="text-2xl font-black text-secondary">
            {annonce.prix} €
          </p>
          <Link href={`/annonces/${annonce.id}`}>
  <button className="text-sm font-medium text-primary hover:underline">
    Détails
  </button>
</Link>
        </div>
      </div>
    </div>
  );
}
