import { Link } from "@tanstack/react-router";
import { PixelSprite, pixelRects } from "./PixelSprite";
import {
  CALENDAR_ICON,
  CLAWS,
  CLOCK_ICON,
  CLOUD,
  FENCE,
  HOUSE,
  MOON,
  PINE,
  PIN_ICON,
  ROCK,
  TALL_PINE,
  WOLF,
} from "./sprites";

const EVENT = {
  date: "11 de diciembre",
  place: "Por confirmar",
  time: "8:00 PM",
};

const ICON_PALETTE = { p: "#f6ecd4" };

const DETAILS = [
  { label: "Fecha", value: EVENT.date, icon: CALENDAR_ICON },
  { label: "Lugar", value: EVENT.place, icon: PIN_ICON },
  { label: "Hora", value: EVENT.time, icon: CLOCK_ICON },
];

const BACK_PINES = [0, 10, 21, 33, 44, 56, 67, 79, 90, 102, 113, 125, 136, 145];
const FRONT_PINES = [26, 41, 58, 74, 89, 104];

export function Invitation() {
  return (
    <article className="invite">
      <PixelSprite
        className="invite-moon"
        rows={MOON}
        palette={{ m: "#ffe7a3", s: "#d9bf72", c: "#e6cc80", g: "rgba(255, 231, 163, 0.14)" }}
      />
      <PixelSprite className="invite-cloud is-left" rows={CLOUD} palette={{ c: "#1f2a52", "+": "#34477e" }} />
      <PixelSprite className="invite-cloud is-right" rows={CLOUD} palette={{ c: "#1f2a52", "+": "#34477e" }} />

      <p className="invite-ribbon">
        <span>Estás invitado a nuestra</span>
      </p>

      <header className="invite-sign">
        <PixelSprite className="invite-claws" rows={CLAWS} palette={{ k: "#140e0a" }} />
        <h1 className="invite-title">
          <span>Noche de</span>
          <span className="is-wolf">Werewolf</span>
        </h1>
      </header>

      <p className="invite-tagline">Descubre quién es el hombre lobo… y sobrevive a la noche.</p>

      <div className="invite-body">
        <div className="invite-info">
          <ul className="invite-details">
            {DETAILS.map((detail) => (
              <li key={detail.label} className="invite-detail">
                <PixelSprite className="invite-icon" rows={detail.icon} palette={ICON_PALETTE} />
                <div>
                  <p className="kicker">{detail.label}</p>
                  <p className="invite-value">{detail.value}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="invite-cta">¡No faltes!</p>
          <div className="invite-actions">
            <Link to="/join" search={{ code: "" }} className="button primary">
              Unirme a la partida
            </Link>
            <Link to="/como-jugar" className="button">
              Cómo jugar
            </Link>
          </div>
        </div>

        <svg className="invite-scene" viewBox="0 0 36 44" shapeRendering="crispEdges" aria-hidden="true">
          {pixelRects(WOLF, { "#": "#070b16", "+": "#8ea0c8", e: "#f0c14a" }, 5, 1)}
          {pixelRects(ROCK, { r: "#0d1324", R: "#3a4e88", d: "#070b16" }, 0, 30)}
        </svg>
      </div>

      <svg className="invite-forest" viewBox="0 14 150 26" shapeRendering="crispEdges" aria-hidden="true">
        {BACK_PINES.map((x, index) => pixelRects(PINE, { t: "#1a2148" }, x, 18 + (index % 3)))}
        <rect x="0" y="31" width="150" height="9" fill="#070b16" />
        {pixelRects(HOUSE, { h: "#141030", w: "#0c0a1c", "*": "#f0c14a" }, 6, 22)}
        {FRONT_PINES.map((x, index) => pixelRects(TALL_PINE, { t: "#0a0f1e" }, x, 20 + (index % 2) * 2))}
        {pixelRects(FENCE, { f: "#2a1c12" }, 113, 30)}
      </svg>
    </article>
  );
}
