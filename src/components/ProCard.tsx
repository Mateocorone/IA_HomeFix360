import { Card, CardContent } from "@/components/ui/card";
export default function ProCard({
  name,
  trade,
  rating,
  reviews,
  location,
}: {
  name: string;
  trade: string;
  rating: number;
  reviews: number;
  location: string;
}) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <div className="w-20 h-20 rounded-xl bg-gray-200" />
          <div className="flex-1">
            <div className="font-medium">{name}</div>
            <div className="text-sm text-[rgb(var(--muted))]">
              {trade} • {rating.toFixed(1)} ★ ({reviews})
            </div>
            <div className="text-sm text-[rgb(var(--muted))]">{location}</div>
            <div className="mt-3">
              <span className="inline-block text-sm px-3 py-1 rounded-xl border">
                Ver perfil
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
