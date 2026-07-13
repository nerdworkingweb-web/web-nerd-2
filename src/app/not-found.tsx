import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="text-sm font-medium text-[var(--accent-light)] mb-4">404</p>
      <h1 className="text-3xl font-semibold text-[var(--foreground)] mb-4">
        Página no encontrada
      </h1>
      <p className="text-[var(--muted)] mb-8">
        La página que buscas no existe o fue movida.
      </p>
      <Link
        href="/"
        className="text-sm font-medium text-[var(--accent-light)] hover:text-[var(--accent)] transition-colors"
      >
        Volver al inicio →
      </Link>
    </Container>
  );
}
