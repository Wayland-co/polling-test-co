import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ThemeTest() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="p-8 space-y-8">
      <section className="space-y-4">
        <h2 className="font-heading text-2xl">Theme tokens</h2>
        <div className="bg-primary text-primary-foreground p-4 rounded-md">
          primary
        </div>
        <div className="bg-accent text-accent-foreground p-4 rounded-md">
          accent
        </div>
        <div className="bg-muted text-muted-foreground p-4 rounded-md">
          muted
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-2xl">Typography</h2>
        <h1 className="font-heading text-4xl">Heading font (Plus Jakarta)</h1>
        <p className="font-body text-base">
          Body font test &mdash; Inter regular weight.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-heading text-2xl">shadcn primitives</h2>
        <div className="flex flex-wrap gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>

        <div className="max-w-sm space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>

        <Card className="max-w-sm">
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>
              Cards inherit theme colors automatically.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">
              Body content uses <code>--card-foreground</code>.
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
