"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Section from "@/components/Section";
import SearchBar from "@/components/SearchBar";
import ServiceCard from "@/components/ServiceCard";
import ProCard from "@/components/ProCard";
import Testimonial from "@/components/Testimonial";
import { popularServices } from "@/lib/services";
import { featuredPros } from "@/lib/pros";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export default function Home() {
  const t = useTranslations();

  return (
    <>
      <Navbar />

      <section className="bg-[rgb(240,245,255)]/70 border-b">
        <div className="container-page py-16 text-center">
          <motion.h1 initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.4}}
            className="text-4xl sm:text-6xl font-semibold tracking-tight">
            {t("hero.title")}
          </motion.h1>
          <p className="mt-4 text-[rgb(var(--muted))]">{t("hero.subtitle")}</p>
          <div className="mt-8 max-w-3xl mx-auto"><SearchBar /></div>
          <div className="mt-4 text-sm text-[rgb(var(--muted))]">{t("hero.badges")}</div>
        </div>
      </section>

      <Section id="servicios" title={t("home.popular.title")} subtitle={t("home.popular.subtitle")}>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {popularServices.map((s) => <ServiceCard key={s} name={s} />)}
        </div>
      </Section>

      <Section id="como-funciona" title={t("home.how")}>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { step: 1, title: t("how.1.title"), desc: t("how.1.desc") },
            { step: 2, title: t("how.2.title"), desc: t("how.2.desc") },
            { step: 3, title: t("how.3.title"), desc: t("how.3.desc") }
          ].map((s) => (
            <div key={s.step} className="rounded-2xl border p-5">
              <div className="text-brand font-semibold">Paso {s.step}</div>
              <div className="mt-1 text-lg font-medium">{s.title}</div>
              <p className="mt-2 text-sm text-[rgb(var(--muted))]">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="profesionales" title={t("home.featured.title")} subtitle={t("home.featured.subtitle")}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredPros.map((p) => <ProCard key={p.name} {...p} />)}
        </div>
      </Section>

      <Section id="opiniones" title={t("home.reviews")}>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { quote: "Servicio rápido y profesional. El presupuesto fue justo y el trabajo impecable.", author: "María G., Novara" },
            { quote: "En menos de un día tenía 3 presupuestos. Trabajo limpio y a tiempo.", author: "Alessandro P., Milano" },
            { quote: "Me encantó lo simple del proceso y la calidad del profesional.", author: "Cecilia R., Legnano" }
          ].map((t, i) => <Testimonial key={i} {...t} />)}
        </div>
      </Section>

      <Footer />
    </>
  );
}
