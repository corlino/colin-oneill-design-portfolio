import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-6xl font-light">404</p>
      <h1 className="mt-4 text-2xl text-fg-muted">Page not found</h1>
      <p className="mt-4 max-w-md text-fg-subtle">The page you’re looking for doesn’t exist or has moved.</p>
      <ButtonLink href="/" size="lg" className="mt-10">
        ← Back to home
      </ButtonLink>
    </div>
  );
}
