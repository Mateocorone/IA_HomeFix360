import { useTranslations } from "next-intl";
export default function Footer() {
  const t = useTranslations();
  return (
    <footer className="mt-16 border-t">
      <div className="container-page py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="font-semibold text-lg">360HomeFix</div>
          <p className="mt-2 text-[rgb(var(--muted))]">{t("footer.tagline")}</p>
        </div>
        <div>
          <div className="font-semibold">{t("footer.company")}</div>
          <ul className="mt-2 space-y-2 text-[rgb(var(--muted))]">
            <li>
              <a href="#">{t("footer.about")}</a>
            </li>
            <li>
              <a href="#">{t("footer.blog")}</a>
            </li>
            <li>
              <a href="#">{t("footer.careers")}</a>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">{t("footer.support")}</div>
          <ul className="mt-2 space-y-2 text-[rgb(var(--muted))]">
            <li>
              <a href="#">{t("footer.help")}</a>
            </li>
            <li>
              <a href="#">{t("footer.contact")}</a>
            </li>
            <li>
              <a href="#">{t("footer.security")}</a>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">{t("footer.legal")}</div>
          <ul className="mt-2 space-y-2 text-[rgb(var(--muted))]">
            <li>
              <a href="#">{t("footer.privacy")}</a>
            </li>
            <li>
              <a href="#">{t("footer.terms")}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container-page py-6 text-xs text-[rgb(var(--muted))]">
          © 2025 360HomeFix. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
