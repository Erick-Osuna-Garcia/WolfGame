import { Link, createFileRoute } from "@tanstack/react-router";
import { Guide } from "../features/guide/Guide";

export const Route = createFileRoute("/como-jugar")({
  component: HowToPlayPage,
});

function HowToPlayPage() {
  return (
    <main className="shell stack">
      <header className="stack">
        <Link to="/" className="back-link">
          Volver
        </Link>
        <h1>Cómo jugar</h1>
        <p>Lee esto en el teléfono antes de que empiece la noche. Cada bloque cabe en una pantalla.</p>
      </header>
      <Guide />
      <Link to="/join" className="button primary guide-cta">
        Ya tengo el código
      </Link>
    </main>
  );
}
