import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { createRoom, listConfigs, rejoin } from "../lib/api";
import { readSession, saveSession } from "../lib/session";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [recovery, setRecovery] = useState("");
  const [error, setError] = useState("");
  const [configId, setConfigId] = useState("");
  const [configs, setConfigs] = useState<{ id: string; name: string }[]>([]);

  useEffect(() => {
    void listConfigs()
      .then(setConfigs)
      .catch(() => undefined);
  }, []);

  return (
    <main className="shell stack">
      <header className="title-screen">
        <svg className="crest" viewBox="0 0 34 18" aria-hidden="true">
          <rect className="twinkle" x="1" y="1" width="1" height="1" fill="#f0c14a" />
          <rect x="5" y="1" width="4" height="1" fill="#f6ecd4" />
          <rect x="3" y="2" width="3" height="1" fill="#f6ecd4" />
          <rect x="8" y="2" width="2" height="1" fill="#f6ecd4" />
          <rect x="2" y="3" width="2" height="1" fill="#f6ecd4" />
          <rect x="2" y="4" width="2" height="1" fill="#f6ecd4" />
          <rect x="2" y="5" width="2" height="1" fill="#f6ecd4" />
          <rect x="2" y="6" width="2" height="1" fill="#f6ecd4" />
          <rect x="3" y="7" width="3" height="1" fill="#f6ecd4" />
          <rect x="8" y="7" width="2" height="1" fill="#f6ecd4" />
          <rect x="5" y="8" width="4" height="1" fill="#f6ecd4" />
          <rect x="18" y="3" width="2" height="1" fill="#d7deee" />
          <rect x="16" y="4" width="5" height="1" fill="#d7deee" />
          <rect x="15" y="5" width="7" height="1" fill="#d7deee" />
          <rect x="14" y="6" width="3" height="1" fill="#d7deee" />
          <rect x="18" y="6" width="4" height="1" fill="#d7deee" />
          <rect x="14" y="7" width="8" height="1" fill="#d7deee" />
          <rect x="15" y="8" width="6" height="1" fill="#d7deee" />
          <rect x="13" y="9" width="14" height="1" fill="#d7deee" />
          <rect x="28" y="8" width="2" height="1" fill="#d7deee" />
          <rect x="30" y="7" width="2" height="1" fill="#d7deee" />
          <rect x="31" y="6" width="1" height="1" fill="#d7deee" />
          <rect x="12" y="10" width="16" height="1" fill="#d7deee" />
          <rect x="12" y="11" width="16" height="1" fill="#d7deee" />
          <rect x="13" y="12" width="14" height="1" fill="#d7deee" />
          <rect x="13" y="13" width="2" height="3" fill="#d7deee" />
          <rect x="17" y="13" width="2" height="3" fill="#d7deee" />
          <rect x="22" y="13" width="2" height="3" fill="#d7deee" />
          <rect x="26" y="13" width="2" height="3" fill="#d7deee" />
        </svg>
        <p className="kicker">Aldea de medianoche</p>
        <h1>Werewolf Online</h1>
        <p className="lede">Reúne la mesa, reparte roles en secreto y conduce la noche desde el navegador.</p>
        <Link to="/como-jugar" className="button">Cómo jugar</Link>
        <Link to="/invitacion" className="guide-link">Ver la invitación</Link>
      </header>

      <section className="panel stack">
        <h2>Unirse</h2>
        <label>
          Código de sala
          <input
            placeholder="ABC123"
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            maxLength={6}
            autoCapitalize="characters"
            autoComplete="off"
            inputMode="text"
          />
        </label>
        <button
          className="primary"
          onClick={() => navigate({ to: "/join", search: { code } })}
        >
          Entrar
        </button>
      </section>

      <section className="panel stack">
        <h2>Crear partida</h2>
        {configs.length > 0 && (
          <select value={configId} onChange={(event) => setConfigId(event.target.value)}>
            <option value="">Sala nueva sin configuración</option>
            {configs.map((config) => (
              <option key={config.id} value={config.id}>{config.name}</option>
            ))}
          </select>
        )}
        <button
          onClick={async () => {
            try {
              const created = await createRoom(configId || undefined);
              saveSession(created.session);
              await navigate({ to: "/room/$code/master", params: { code: created.session.roomCode } });
            } catch (err) {
              setError(err instanceof Error ? err.message : "No se pudo crear la sala");
            }
          }}
        >
          Crear partida
        </button>
      </section>

      <section className="panel stack">
        <h2>Recuperar asiento</h2>
        <input
          placeholder="Código de recuperación"
          value={recovery}
          onChange={(event) => setRecovery(event.target.value.toUpperCase())}
        />
        <button
          onClick={async () => {
            try {
              const stored = readSession();
              const result = await rejoin(stored?.token, recovery || undefined);
              if (result.session.token) saveSession({ ...result.session, token: result.session.token || stored?.token || "" });
              const path = result.session.kind === "GAME_MASTER" ? "/room/$code/master" : "/room/$code";
              await navigate({ to: path, params: { code: result.session.roomCode } });
            } catch (err) {
              setError(err instanceof Error ? err.message : "No se pudo recuperar la sesión");
            }
          }}
        >
          Volver a mi asiento
        </button>
      </section>
      {error && <p className="error">{error}</p>}
    </main>
  );
}
