import { NextResponse } from 'next/server';

// 1. Déclaration des données directement dans le fichier
export const annonces = [
  {
    id: 1,
    nom: "Appareil Photo Vintage",
    image: "../../AppareilPhoto.jpeg",
    description: "Un magnifique appareil argentique fonctionnel.",
    prix: 120,
    categorie: "Électronique"
  },
  {
    id: 2,
    nom: "Vélo de Route",
    image: "../../VéloRoute.jpeg",
    description: "Cadre en carbone, parfait pour les longues sorties.",
    prix: 850,
    categorie: "Sport"
  },
  {
    id: 3,
    nom: "Fauteuil Scandinave",
    image: "../../FauteuilScandinave.jpeg",
    description: "Design épuré et confort exceptionnel.",
    prix: 210,
    categorie: "Maison"
  },
  {
    id: 4,
    nom: "Montre Connectée",
    image: "../../MontreConnect.jpeg",
    description: "Suivi santé et notifications en temps réel.",
    prix: 199,
    categorie: "Accessoires"
  },
  {
    id: 5,
    nom: "Guitare Acoustique",
    image: "../../GuitareAcoustique.jpeg",
    description: "Idéale pour débutants et confirmés.",
    prix: 340,
    categorie: "Musique"
  },
  {
    id: 6,
    nom: "Livre de Collection",
    image: "../../LivreCollection.jpg" ,
    description: "Édition limitée de 1950.",
    prix: 45,
    categorie: "Loisirs"
  },
  {
id: 7,
nom: "Appareil photo professionnel",
image: "../../cam.jpg",
description: "Appareil photo reflex numérique haut de gamme avec capteur plein format, 45MP,stabilisation d'image intégrée et enregistrement vidéo 4K. Idéal pour les photographesprofessionnels et les vidéastes.",
prix: 1299.99,
categorie: "Électronique"
},
{
id: 8,
nom: "Veste imperméable",
image: "../../veste.jpg",
description: "Veste imperméable et respirante avec membrane technique. Capuche ajustable,multiples poches et coutures étanchées. Parfaite pour les activités outdoor par tous les temps.",
prix: 129.95,
categorie: "Vêtements"
},
{
id: 9,
nom: "Robot cuiseur multifonction",
image: "../../robot-cuisine.jpg",
description: "Robot cuiseur multifonction avec 12 programmes automatiques, balance intégrée etécran tactile. Livre de 200 recettes inclus. Idéal pour préparer des repas variés sans effort.",
prix: 449.00,
categorie: "Maison"
},
{
id: 10,
nom: "VTT tout-terrain",
image: "../../vtt.jpg",
description: "VTT semi-rigide avec cadre en aluminium léger, suspension avant 120mm,transmission 12 vitesses et freins à disque hydrauliques. Parfait pour les sentiers techniques et leslongues sorties.",
prix: 799.00,
categorie: "Loisirs"
},
{
id: 11,
nom: "Smartphone dernière génération",
image: "../../smartphone.jpg",
description: "Smartphone haut de gamme avec écran AMOLED 6,7\", processeur octa-core, 12GoRAM, 256Go stockage, quadruple appareil photo et batterie longue durée. Compatible 5G.",
prix: 899.99,
categorie: "Électronique"
},
{
id: 12,
nom: "Table de salon design",
image: "../../table.jpg",
description: "Table basse contemporaine en chêne massif et métal noir. Plateau avec finitionhuilée naturelle et piètement géométrique original. S'intègre parfaitement dans tous les intérieursmodernes.",
prix: 349.00,
categorie: "Maison"
},
{
id: 13,
nom: "Costume sur mesure",
image: "../../costume.jpg",
description: "Costume deux pièces en laine vierge italienne. Coupe moderne, doublure en soie etfinitions main. Livré avec chemise et cravate assorties. Pour les grandes occasions.",
prix: 599.00,
categorie: "Vêtements"
},
{
id: 14,
nom: "Drone avec caméra 4K",
image: "../../drone.jpg",
description: "Drone compact avec caméra stabilisée 4K, autonomie de 30 minutes, portée de 10kmet détection d'obstacles omnidirectionnelle. Idéal pour les prises de vue aériennes spectaculaires.",
prix: 799.95,
categorie: "Électronique"
},
{
id: 15,
nom: "Set de yoga complet",
image: "../../yoga.jpg",
description: "Kit complet comprenant tapis antidérapant, 2 blocs, sangle, couverture et sac detransport. Matériaux écologiques et hypoallergéniques. Pour une pratique du yoga en toutesérénité.",
prix: 89.99,
categorie: "Loisirs"
}
];
// 2. Gestionnaire de route (API)
export async function GET(request, context) {
  // En 2025 (Next.js 15), on attend la promesse des params
  const params = await context.params;
  const id = params.id;

  // Recherche de l'annonce par ID
  const annonce = annonces.find((a) => a.id === parseInt(id));

  // Vérification si l'annonce existe
  if (!annonce) {
    return NextResponse.json(
      { error: "Annonce introuvable" }, 
      { status: 404 }
    );
  }

  // Renvoi des données au format JSON
  return NextResponse.json(annonce);
}
