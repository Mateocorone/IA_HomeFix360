export default function Section({
  title,
  subtitle,
  children,
  id,
}: {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="py-10 sm:py-14">
      <div className="container-page">
        {title && (
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="mt-2 text-[rgb(var(--muted))]">{subtitle}</p>
        )}
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
