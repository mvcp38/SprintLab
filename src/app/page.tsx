import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Boxes, Database, Palette } from "lucide-react";

const features = [
  {
    title: "Next.js App Router",
    description: "Modern React framework with file-based routing, server components, and fast refresh.",
    icon: Boxes,
  },
  {
    title: "Supabase ready",
    description: "Client and server helpers wired up. Add your env vars and start building with Postgres & auth.",
    icon: Database,
  },
  {
    title: "shadcn/ui + themes",
    description: "Composable UI primitives with a swappable theme. Toggle light/dark or swap the palette in CSS.",
    icon: Palette,
  },
];

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.18),transparent)]" />

      <header className="flex items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
            S
          </div>
          <span className="text-lg font-semibold tracking-tight">SprintLab</span>
        </div>
        <ThemeToggle />
      </header>

      <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-16 text-center sm:px-10 sm:py-24">
        <Badge variant="secondary" className="mb-6">
          Next.js + Supabase + shadcn/ui
        </Badge>

        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-6xl">
          Hello, world.
          <span className="block text-primary">Welcome to SprintLab.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground text-balance">
          A clean starter for building fast. Plan your sprints, ship your ideas, and keep
          everything in one place.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" asChild>
            <a href="https://nextjs.org/docs" target="_blank" rel="noreferrer">
              Get started <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="https://ui.shadcn.com" target="_blank" rel="noreferrer">
              Browse components
            </a>
          </Button>
        </div>

        <div className="mt-20 grid w-full gap-6 text-left sm:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="bg-card/60 backdrop-blur">
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <feature.icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      </section>

      <footer className="px-6 py-8 text-center text-sm text-muted-foreground sm:px-10">
        <p>
          Built with Next.js, Supabase, shadcn/ui, and Docker.{" "}
          <span className="font-medium text-foreground">SprintLab</span>.
        </p>
      </footer>
    </main>
  );
}
