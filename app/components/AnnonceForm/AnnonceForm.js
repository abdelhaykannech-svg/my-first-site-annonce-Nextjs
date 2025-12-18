// AnnonceForm.js
"use client";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schemaPublier = yup.object({
  nom: yup.string().min(4, "Minimum 4 caractères").required("Le nom est obligatoire"),
  prix: yup.string().matches(/^\d{8}$/, "Le prix doit faire exactement 8 chiffres").required("Obligatoire"),
  description: yup.string().max(30, "Maximum 30 caractères").required("Le message est obligatoire"),
  categorie: yup.string().required("Sélectionnez une catégorie"),
  image: yup.string().url("URL invalide").required("L'URL de l'image est requise")
}).required();

export default function AnnonceForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schemaPublier) });

  return (
    <form onSubmit={handleSubmit((data) => console.log(data))} className="max-w-md mx-auto space-y-4 p-4 border rounded">
      <h2 className="text-2xl font-bold text-center">Publier une annonce</h2>
      
      <input {...register("nom")} placeholder="Nom de l'annonce" className="w-full border p-2 rounded" />
      <p className="text-red-500 text-sm">{errors.nom?.message}</p>

      <input {...register("prix")} placeholder="Prix (8 chiffres)" className="w-full border p-2 rounded" />
      <p className="text-red-500 text-sm">{errors.prix?.message}</p>

      <textarea {...register("description")} placeholder="Description (max 30 chars)" className="w-full border p-2 rounded" />
      <p className="text-red-500 text-sm">{errors.description?.message}</p>

      <select {...register("categorie")} className="w-full border p-2 rounded">
        <option value="">Choisir une catégorie</option>
        <option value="Électronique">Électronique</option>
        <option value="Immobilier">Immobilier</option>
        <option value="Emploi">Emploi</option>
      </select>
      <p className="text-red-500 text-sm">{errors.categorie?.message}</p>

      <input {...register("image")} placeholder="URL de l'image" className="w-full border p-2 rounded" />
      <p className="text-red-500 text-sm">{errors.image?.message}</p>

      <button className="w-full bg-blue-600 text-white py-2 rounded">Publier</button>
    </form>
  );
}
