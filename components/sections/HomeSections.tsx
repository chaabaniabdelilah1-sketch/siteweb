"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { serviceCards, stats, testimonials } from "@/content/site-content";
import { getWhatsAppLink } from "@/lib/site-config";

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-white py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2 md:px-6">
        <div>
          <h1 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
            CRM, ERP & E-commerce sur mesure pour accélérer votre croissance
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Nous concevons des plateformes robustes, livrées dans les délais, avec accompagnement.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="rounded-lg bg-orange-500 px-5 py-3 text-center font-semibold text-white hover:bg-orange-600">
              WhatsApp
            </a>
            <Link href="/contact" className="rounded-lg border border-slate-300 px-5 py-3 text-center font-semibold">
              Demander un devis
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold text-slate-500">Dashboard aperçu</p>
          <div className="mt-4 grid gap-3">
            <div className="h-3 w-2/3 rounded bg-blue-200" />
            <div className="h-3 w-1/2 rounded bg-blue-100" />
            <div className="h-24 rounded bg-slate-100" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatsSection() {
  return (
    <section className="py-10">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 md:grid-cols-4 md:px-6">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border bg-white p-5 text-center">
            <p className="text-3xl font-bold text-blue-700">{s.value}</p>
            <p className="mt-1 text-xs uppercase tracking-wide text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ServicesPreviewSection() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-3xl font-semibold text-slate-900">Nos solutions</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {serviceCards.map((service) => (
            <motion.article key={service.slug} whileHover={{ y: -5 }} className="rounded-2xl border bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{service.description}</p>
              <ul className="mt-3 list-inside list-disc text-sm text-slate-600">
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <Link href={`/services/${service.slug}`} className="mt-4 inline-block text-sm font-semibold text-blue-700">
                En savoir plus
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="bg-slate-50 py-14">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h2 className="text-3xl font-semibold text-slate-900">Témoignages clients</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-xl border bg-white p-5">
              <p className="text-amber-500">★★★★★</p>
              <p className="mt-2 text-sm italic text-slate-700">&quot;{item.quote}&quot;</p>
              <p className="mt-4 text-sm font-semibold">{item.name}</p>
              <p className="text-xs text-slate-500">
                {item.role} · {item.company}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
