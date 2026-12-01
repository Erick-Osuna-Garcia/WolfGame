# Werewolf Online

Motor de partidas de deducción social en el navegador. El Game Master crea una sala, comparte un código o un QR, y cada jugador ve solo su rol. El servidor decide las reglas; los teléfonos solo muestran el estado.

## Requisitos

- Node.js 22+
- pnpm 10+
- PostgreSQL es opcional en local. Sin `DATABASE_URL` la API usa memoria. Con Docker:

```bash
docker compose up -d
```

Copia `.env.example` a `.env` si quieres persistir en Postgres.

## Desarrollo

```bash
pnpm install
pnpm test
pnpm dev
```

- Web: http://localhost:3000
- API: http://localhost:3001 (solo en esta PC; los teléfonos no la necesitan)

## Jugar en la WiFi de casa

Hasta 15 teléfonos (el cupo es 30) entran con el navegador, sin app.

1. Todos los teléfonos en la **misma WiFi de casa**, no en la red de invitados (esa suele aislar los dispositivos).
2. En esta PC: `pnpm dev`.
3. El anfitrión crea la sala. El panel muestra un código, un QR y una URL `http://<ip-de-esta-pc>:3000/join?code=...` aunque la página se haya abierto en localhost.
4. Cada jugador escanea el QR, escribe su nombre y entra. El lobby se actualiza solo.

Una sola vez, en PowerShell como administrador:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\allow-lan-firewall.ps1
```

Eso abre el puerto 3000. El 3001 no se expone.

## Entregas

- V1 sala, QR, sesión y lobby en vivo
- V2 roles privados, fases y panel del Game Master
- V3 noche, votación y ganador
- V4 historial y configuraciones reutilizables

## Pruebas

```bash
pnpm test:rules
pnpm --filter @werewolf/api test
```
