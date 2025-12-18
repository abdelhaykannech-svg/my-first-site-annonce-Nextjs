// InscriptionForm.js
"use client";
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  nom: yup.string().min(5, "Minimum 5 caractères").required("Obligatoire"),
  cin: yup.string().matches(/^\d{8}$/, "Doit contenir exactement 8 chiffres").required("Obligatoire"),
  email: yup.string().email("Email invalide").required("Obligatoire"),
  password: yup.string().min(6, "Minimum 6 caractères").required("Obligatoire"),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], "Les mots de passe ne correspondent pas")
    .required("Confirmation obligatoire"),
  conditions: yup.boolean().oneOf([true], "Vous devez accepter les conditions")
}).required();

export default function InscriptionForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: yupResolver(schema) });

  return (
    <form onSubmit={handleSubmit((data) => console.log(data))} className="max-w-md mx-auto space-y-4 p-4 border rounded">
      <h2 className="text-2xl font-bold">Inscription</h2>
      <input {...register("nom")} placeholder="Nom complet" className="w-full border p-2 rounded" />
      <p className="text-red-500 text-sm">{errors.nom?.message}</p>

      <input {...register("cin")} placeholder="CIN (8 chiffres)" className="w-full border p-2 rounded" />
      <p className="text-red-500 text-sm">{errors.cin?.message}</p>

      <input {...register("email")} placeholder="Email" className="w-full border p-2 rounded" />
      <p className="text-red-500 text-sm">{errors.email?.message}</p>

      <input type="password" {...register("password")} placeholder="Mot de passe" className="w-full border p-2 rounded" />
      <p className="text-red-500 text-sm">{errors.password?.message}</p>

      <input type="password" {...register("confirmPassword")} placeholder="Confirmer mot de passe" className="w-full border p-2 rounded" />
      <p className="text-red-500 text-sm">{errors.confirmPassword?.message}</p>

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register("conditions")} /> J'accepte les conditions
      </label>
      <p className="text-red-500 text-sm">{errors.conditions?.message}</p>

      <button className="w-full bg-green-600 text-white py-2 rounded">S'inscrire</button>
    </form>
  );
}
