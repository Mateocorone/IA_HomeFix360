"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export default function SearchBar() {
  const t = useTranslations();
  const [q, setQ] = useState("");
  const [where, setWhere] = useState("");

  function go() {
    const url = `/services?q=${encodeURIComponent(q)}&where=${encodeURIComponent(where)}`;
    window.location.href = url;
  }

  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-[1fr_320px_auto] gap-3">
      <div className="relative">
        <Input
          className="h-12 rounded-2xl pl-10"
          placeholder={t("search.placeholder.q")}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--muted))]">🔎</span>
      </div>
      <div className="relative">
        <Input
          className="h-12 rounded-2xl pl-10"
          placeholder={t("search.placeholder.where")}
          value={where}
          onChange={(e) => setWhere(e.target.value)}
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[rgb(var(--muted))]">📍</span>
      </div>
      <Button onClick={go} className="h-12 rounded-2xl">
        {t("search.button")}
      </Button>
    </motion.div>
  );
}
