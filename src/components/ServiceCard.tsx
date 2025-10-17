import { Card, CardContent } from "@/components/ui/card";
export default function ServiceCard({ name }: { name: string }) {
  return (
    <a
      href={`/services?category=${encodeURIComponent(name)}`}
      className="block"
    >
      <Card className="rounded-2xl hover:shadow-soft transition-shadow">
        <CardContent className="p-4">
          <div className="text-lg font-medium">{name}</div>
          <div className="text-sm text-[rgb(var(--muted))]">
            Profesionales cerca de ti
          </div>
        </CardContent>
      </Card>
    </a>
  );
}
