"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactInput } from "@/lib/validation/contact";

export function ContactForm() {
  const [status, setStatus] = useState<string>("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { projectType: "crm", timeline: "a-definir", rgpd: false, website: "" },
  });

  const onSubmit = async (values: ContactInput) => {
    setStatus("");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (res.ok) {
      setStatus("Votre demande a été envoyée avec succès.");
      reset();
    } else {
      setStatus("Une erreur est survenue, merci de réessayer.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 rounded-2xl border bg-white p-6 shadow-sm">
      <input {...register("website")} className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Prénom" error={errors.firstName?.message}><input {...register("firstName")} className="input" /></Field>
        <Field label="Nom" error={errors.lastName?.message}><input {...register("lastName")} className="input" /></Field>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="E-mail" error={errors.email?.message}><input {...register("email")} className="input" type="email" /></Field>
        <Field label="Téléphone" error={errors.phone?.message}><input {...register("phone")} className="input" /></Field>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Type de projet" error={errors.projectType?.message}>
          <select {...register("projectType")} className="input">
            <option value="crm">CRM</option><option value="erp">ERP</option><option value="ecommerce">E-commerce</option><option value="autre">Autre</option>
          </select>
        </Field>
        <Field label="Secteur" error={errors.sector?.message}><input {...register("sector")} className="input" /></Field>
      </div>
      <Field label="Délai" error={errors.timeline?.message}>
        <select {...register("timeline")} className="input">
          <option value="urgent">Urgent (&lt; 1 mois)</option><option value="1-3mois">1-3 mois</option><option value="3-6mois">3-6 mois</option><option value="a-definir">A définir</option>
        </select>
      </Field>
      <Field label="Description du besoin" error={errors.message?.message}>
        <textarea {...register("message")} className="input min-h-28 py-3" />
      </Field>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" {...register("rgpd")} className="mt-1" />
        J&apos;accepte le traitement de mes données conformément au RGPD.
      </label>
      {errors.rgpd ? <p className="text-xs text-red-600">{errors.rgpd.message as string}</p> : null}
      <button disabled={isSubmitting} type="submit" className="rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white hover:bg-orange-600 disabled:opacity-70">
        {isSubmitting ? "Envoi en cours..." : "Envoyer ma demande"}
      </button>
      {status ? <p className="text-sm text-slate-700">{status}</p> : null}
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      {children}
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
