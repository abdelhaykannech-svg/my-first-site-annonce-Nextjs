import Link from 'next/link';

export default function Home() {
  return (
    <main>
      {/* Bannière / Hero Section */}
      <section className="relative bg-amber-500 bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-black/50"></div> {/* Overlay pour lisibilité */}

        <div className="relative mx-auto max-w-screen-xl px-4 py-32 lg:flex lg:h-screen lg:items-center">
          <div className="mx-auto max-w-xl text-center">
            {/* Titre avec police Itim (via la classe globale h1) */}
            <h1 className="text-4xl font-extrabold text-white sm:text-6xl">
              Trouvez la perle rare sur <span className="text-primary">MonAnnonce</span>
            </h1>

            <p className="mt-4 text-white/90 sm:text-xl font-sans">
              La plateforme de confiance pour acheter et vendre des objets d'exception près de chez vous.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {/* Bouton Annonces (Couleur Primaire) */}
              <Link
                href="/annonces"
                className="block w-full rounded bg-primary px-12 py-3 text-sm font-medium text-white shadow hover:bg-opacity-90 focus:outline-none focus:ring active:bg-blue-500 sm:w-auto"
              >
                Annonces
              </Link>

              {/* Bouton Publier (Couleur Secondaire) */}
              <Link
                href="/publier"
                className="block w-full rounded bg-secondary px-12 py-3 text-sm font-medium text-white shadow hover:bg-opacity-90 focus:outline-none focus:ring active:bg-rose-700 sm:w-auto"
              >
                Publier
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
