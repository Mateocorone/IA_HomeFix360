"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const locales = ["es", "en", "it", "fr", "de"] as const;
export default function LocaleSwitcher() {
  const pathname = usePathname() || "/es";
  const parts = pathname.split("/").filter(Boolean);
  const current = locales.includes(parts[0] as any) ? parts[0] : "es";
  function swap(n: string) {
    const arr = pathname.split("/").filter(Boolean);
    if (locales.includes(arr[0] as any)) arr[0] = n;
    else arr.unshift(n);
    return "/" + arr.join("/");
  }
  return (
    <div className="flex items-center gap-2 text-sm">
      {locales.map((l) => (
        <Link
          key={l}
          href={swap(l)}
          className={`px-2 py-1 rounded ${
            current === l ? "bg-brand text-white" : "border"
          }`}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
