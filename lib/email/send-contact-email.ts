import { Resend } from "resend";
import type { ContactInput } from "@/lib/validation/contact";
import { getServerEnv } from "@/lib/env";
import { siteConfig } from "@/lib/site-config";

const projectLabels: Record<ContactInput["projectType"], string> = {
  crm: "CRM",
  erp: "ERP",
  ecommerce: "E-commerce",
  autre: "Autre",
};

const timelineLabels: Record<ContactInput["timeline"], string> = {
  urgent: "Urgent (< 1 mois)",
  "1-3mois": "1–3 mois",
  "3-6mois": "3–6 mois",
  "a-definir": "À définir",
};

export type SendContactResult =
  | { ok: true; mode: "resend" | "skipped" }
  | { ok: false; error: string };

/**
 * Sends contact form notification via Resend when RESEND_API_KEY, EMAIL_FROM, CONTACT_TO_EMAIL are set.
 * In development without keys, returns skipped (caller may still respond 200 to user).
 */
export async function sendContactEmail(data: ContactInput): Promise<SendContactResult> {
  const env = getServerEnv();
  const to = env.CONTACT_TO_EMAIL;
  const from = env.EMAIL_FROM;
  const apiKey = env.RESEND_API_KEY;

  if (!apiKey || !from || !to) {
    return { ok: true, mode: "skipped" };
  }

  const resend = new Resend(apiKey);
  const subject = `[${siteConfig.name}] Lead — ${projectLabels[data.projectType]} — ${data.lastName}`;
  const text = [
    `Nouvelle demande depuis le site`,
    ``,
    `Nom: ${data.firstName} ${data.lastName}`,
    `Email: ${data.email}`,
    `Téléphone: ${data.phone}`,
    `Type: ${projectLabels[data.projectType]}`,
    `Secteur: ${data.sector}`,
    `Délai: ${timelineLabels[data.timeline]}`,
    ``,
    `Message:`,
    data.message,
  ].join("\n");

  const html = `
    <h2>Nouvelle demande</h2>
    <p><strong>Nom :</strong> ${escapeHtml(data.firstName)} ${escapeHtml(data.lastName)}</p>
    <p><strong>Email :</strong> <a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></p>
    <p><strong>Téléphone :</strong> ${escapeHtml(data.phone)}</p>
    <p><strong>Type :</strong> ${escapeHtml(projectLabels[data.projectType])}</p>
    <p><strong>Secteur :</strong> ${escapeHtml(data.sector)}</p>
    <p><strong>Délai :</strong> ${escapeHtml(timelineLabels[data.timeline])}</p>
    <p><strong>Message :</strong></p>
    <p>${escapeHtml(data.message).replace(/\n/g, "<br/>")}</p>
  `;

  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: data.email,
    subject,
    text,
    html,
  });

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true, mode: "resend" };
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
