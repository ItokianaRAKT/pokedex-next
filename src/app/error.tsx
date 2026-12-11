"use client";

import "@/styles/error.css";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="error-state">
      <p>Impossible de charger le Pokédex.</p>
      <button type="button" onClick={() => reset()}>
        Réessayer
      </button>
    </main>
  );
}
