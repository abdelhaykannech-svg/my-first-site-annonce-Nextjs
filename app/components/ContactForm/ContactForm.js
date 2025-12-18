// components/ContactForm.tsx
"use client";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Définition du schéma de validation avec Yup
const schema = yup.object({
  name: yup.string()
    .min(4, 'Le nom doit contenir au moins 4 caractères')
    .required('Le nom est obligatoire'),
  email: yup.string()
    .email('Email invalide')
    .required('Email obligatoire'),
  telephone: yup.string()
    .matches(/^[0-9]{8}$/, 'Le numéro doit contenir exactement 8 chiffres')
    .required('Numéro de téléphone obligatoire'),
  message: yup.string()
    .max(30, 'Le message ne doit pas dépasser 30 caractères')
    .required('Le message est obligatoire'),
}).required();

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    console.log("Données envoyées :", data);
    alert("Message envoyé avec succès !");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
      <div>
        <label className="block text-sm font-medium text-gray-700">Nom</label>
        <input {...register("name")} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-2 border" />
        <p className="text-secondary text-xs mt-1">{errors.name?.message}</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input {...register("email")} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-2 border" />
        <p className="text-secondary text-xs mt-1">{errors.email?.message}</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Téléphone (8 chiffres)</label>
        <input {...register("telephone")} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-2 border" />
        <p className="text-secondary text-xs mt-1">{errors.telephone?.message}</p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Message (max 30 car.)</label>
        <textarea {...register("message")} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary p-2 border" rows={3} />
        <p className="text-secondary text-xs mt-1">{errors.message?.message}</p>
      </div>

      <button type="submit" className="w-full bg-primary text-white font-bold py-2 px-4 rounded hover:bg-opacity-90 transition">
        Envoyer
      </button>
    </form>
  );
}
