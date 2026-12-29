import { Badge, Card, CardDescription, CardHeader, CardTitle, SectionHeading } from "@/components/ui";

export interface RoutePlaceholderProps {
  route: string;
  title: string;
  description: string;
}

/**
 * Minimal Phase 1 placeholder rendered by prepared route directories.
 * Feature pages will be implemented in subsequent phases.
 */
export function RoutePlaceholder({
  route,
  title,
  description,
}: RoutePlaceholderProps) {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-[var(--container-max)] flex-col justify-center px-6 py-16">
      <Card variant="default" className="mx-auto w-full max-w-xl">
        <div className="mb-4 flex items-center gap-2">
          <Badge tone="primary" dot>
            Phase 1 Scaffold
          </Badge>
          <Badge tone="neutral" className="font-mono">
            {route}
          </Badge>
        </div>

        <SectionHeading as="h1" title={title} description={description} />

        <CardHeader className="mt-5 border-t border-[var(--border-subtle)] pt-4">
          <CardTitle className="text-sm font-medium text-[var(--text-secondary)]">
            Status
          </CardTitle>
          <CardDescription className="text-xs">
            This route directory is initialized and ready for implementation in Phase 2+.
            All data and logic remain 100% client-side.
          </CardDescription>
        </CardHeader>
      </Card>
    </main>
  );
}
