"use client";
import Link from "next/link";
import { useState } from "react";
import { useTranslations } from "next-intl";
import LocaleSwitcher from "./LocaleSwitcher";
import { Button } from "@/components/ui/button";
export default function Navbar() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-[rgb(var(--bg))]/80 backdrop-blur border-b">
      <div className="container-page h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl">
          360HomeFix
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="#servicios" className="hover:opacity-80">
            {t("nav.services")}
          </Link>
          <Link href="#profesionales" className="hover:opacity-80">
            {t("nav.pros")}
          </Link>
          <Link href="#opiniones" className="hover:opacity-80">
            {t("nav.reviews")}
          </Link>
          <Link href="#como-funciona" className="hover:opacity-80">
            {t("nav.how")}
          </Link>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <LocaleSwitcher />
          <Button className="rounded-2xl">{t("cta.post")}</Button>
        </div>
        <button
          className="md:hidden p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          ☰
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t">
          <div className="container-page py-3 flex flex-col gap-3">
            <Link href="#servicios">{t("nav.services")}</Link>
            <Link href="#profesionales">{t("nav.pros")}</Link>
            <Link href="#opiniones">{t("nav.reviews")}</Link>
            <Link href="#como-funciona">{t("nav.how")}</Link>
            <LocaleSwitcher />
            <Button className="w-max rounded-2xl">{t("cta.post")}</Button>
          </div>
        </div>
      )}
    </header>
  );
}
