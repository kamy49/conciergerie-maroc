"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const schema = z.object({
  nom: z.string().min(2, "Nom trop court"),
  email: z.string().email("Email invalide"),
  telephone: z.string().optional(),
  type: z.enum(["proprietaire", "voyageur"], { error: () => ({ message: "Choisissez un type" }) }),
  ville: z.enum(["marrakech", "essaouira", "les-deux"], { error: () => ({ message: "Choisissez une ville" }) }),
  typeBien: z.string().optional(),
  message: z.string().min(10, "Message trop court (min. 10 caractères)"),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: FormData) => {
    await new Promise(r => setTimeout(r, 800));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl p-10 shadow-warm text-center">
        <div className="w-20 h-20 bg-[#C4622D]/10 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 size={40} className="text-[#C4622D]" />
        </div>
        <h3 className="font-display text-2xl font-bold text-[#1A1A1A] mb-3">
          Message envoyé !
        </h3>
        <p className="text-[#6B5A4E] leading-relaxed mb-5">
          Merci pour votre message. Notre équipe vous contacte dans les <strong>24h</strong> pour
          discuter de votre projet et vous fournir une estimation gratuite.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-[#C4622D] font-medium hover:underline text-sm"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const fieldClass = (err?: { message?: string }) =>
    `w-full border rounded-xl px-4 py-3 text-[#1A1A1A] text-sm focus:outline-none transition-colors bg-[#FDFAF7] ${
      err
        ? "border-red-400 focus:border-red-500"
        : "border-[#D4A843]/30 focus:border-[#C4622D] focus:ring-2 focus:ring-[#C4622D]/15"
    }`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-3xl p-8 shadow-warm space-y-5">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-[#1A1A1A] mb-1.5">
            Nom complet *
          </label>
          <input {...register("nom")} placeholder="Votre nom" className={fieldClass(errors.nom)} />
          {errors.nom && <p className="text-red-500 text-xs mt-1">{errors.nom.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#1A1A1A] mb-1.5">Email *</label>
          <input {...register("email")} type="email" placeholder="votre@email.com" className={fieldClass(errors.email)} />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#1A1A1A] mb-1.5">
          Téléphone (avec indicatif)
        </label>
        <input {...register("telephone")} placeholder="+212 6 XX XX XX XX" className={fieldClass()} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-[#1A1A1A] mb-1.5">Je suis *</label>
          <select {...register("type")} className={`${fieldClass(errors.type)} appearance-none cursor-pointer`}>
            <option value="">Choisir...</option>
            <option value="proprietaire">Propriétaire</option>
            <option value="voyageur">Voyageur</option>
          </select>
          {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#1A1A1A] mb-1.5">Ville concernée *</label>
          <select {...register("ville")} className={`${fieldClass(errors.ville)} appearance-none cursor-pointer`}>
            <option value="">Choisir...</option>
            <option value="marrakech">Marrakech</option>
            <option value="essaouira">Essaouira</option>
            <option value="les-deux">Les deux</option>
          </select>
          {errors.ville && <p className="text-red-500 text-xs mt-1">{errors.ville.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#1A1A1A] mb-1.5">Type de bien</label>
        <select {...register("typeBien")} className={`${fieldClass()} appearance-none cursor-pointer`}>
          <option value="">Sélectionner...</option>
          {["Appartement", "Studio", "Villa", "Riad", "Maison d'hôtes", "Autre"].map(t => (
            <option key={t} value={t.toLowerCase()}>{t}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-[#1A1A1A] mb-1.5">Message *</label>
        <textarea
          {...register("message")}
          rows={4}
          placeholder="Décrivez votre bien, vos attentes, vos questions..."
          className={`${fieldClass(errors.message)} resize-none`}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary w-full justify-center text-base py-4 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
            </svg>
            Envoi en cours...
          </span>
        ) : (
          <>
            <Send size={18} /> Envoyer ma demande
          </>
        )}
      </button>

      <p className="text-center text-[#8A7A6A] text-xs">
        Réponse garantie sous 24h · Estimation gratuite · Sans engagement
      </p>
    </form>
  );
}
