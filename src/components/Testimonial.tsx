import { Card, CardContent } from "@/components/ui/card";
export default function Testimonial({
  quote,
  author,
}: {
  quote: string;
  author: string;
}) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-4">
        <div className="text-amber-500 text-lg">★★★★★</div>
        <blockquote className="mt-2 text-sm text-[rgb(var(--muted))]">
          {quote}
        </blockquote>
        <figcaption className="mt-3 text-sm">{author}</figcaption>
      </CardContent>
    </Card>
  );
}
