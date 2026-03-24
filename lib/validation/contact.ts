import { z } from "zod";

export const projectTypeEnum = z.enum(["crm", "erp", "ecommerce", "autre"]);
export const timelineEnum = z.enum(["urgent", "1-3mois", "3-6mois", "a-definir"]);

export const contactSchema = z.object({
  firstName: z.string().min(2, "Prénom requis"),
  lastName: z.string().min(2, "Nom requis"),
  email: z.string().email("E-mail invalide"),
  phone: z.string().min(8, "Téléphone requis"),
  projectType: projectTypeEnum,
  sector: z.string().min(2, "Secteur requis"),
  message: z.string().min(20, "Décrivez votre projet (20 car. min)"),
  timeline: timelineEnum,
  rgpd: z.boolean().refine((value) => value, "Obligatoire"),
  website: z.string().optional(), // honeypot
});

export type ContactInput = z.infer<typeof contactSchema>;
