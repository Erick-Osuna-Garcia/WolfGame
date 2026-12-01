import { ROLE_CATALOG } from "@werewolf/game-rules/catalog";
import { ROLE_ORDER, ROLE_SCREEN, ROLE_UNLOCKS, TEAM_LABEL, WOLF_COUNTS } from "./howToPlay";

export function Guide() {
  return (
    <>
      <nav className="guide-nav" aria-label="Guía">
        <a href="#la-vuelta">La vuelta</a>
        <a href="#tu-telefono">Tu teléfono</a>
        <a href="#como-se-gana">Cómo se gana</a>
        <a href="#roles">Roles</a>
        <a href="#la-mesa">La mesa</a>
        <a href="#game-master">Game Master</a>
      </nav>

      <section id="la-vuelta" className="panel stack guide">
        <h2>La vuelta</h2>
        <p>Cada ronda recorre la misma noche y el mismo día, hasta que un bando gana.</p>
        <div className="stack">
          <article className="cycle-step">
            <strong>Noche</strong>
            <p>Quien tiene poder toca un nombre y confirma. El resto espera. Los lobos eligen una víctima: gana el nombre con más votos de la manada; si empatan, esa noche no hay víctima.</p>
          </article>
          <article className="cycle-step">
            <strong>Amanecer</strong>
            <p>Se anuncia quién falta. La víctima de los lobos muere, salvo que el protector la cubra o la bruja la cure. El veneno de la bruja mata a otra persona. Si la niña miró y la descubrieron, muere. Quien esté enlazado muere con su pareja.</p>
          </article>
          <article className="cycle-step">
            <strong>Hablar · 3 minutos</strong>
            <p>Discute en voz alta. No enseñes tu tarjeta.</p>
          </article>
          <article className="cycle-step">
            <strong>Votar · 1 minuto</strong>
            <p>Elige a quién eliminar. Tu voto es secreto. El más votado sale. Un empate, o una mayoría de abstenciones, no elimina a nadie.</p>
          </article>
        </div>
      </section>

      <section id="tu-telefono" className="panel stack guide">
        <h2>Qué ves en el teléfono</h2>
        <ul>
          <li>Arriba está la fase y el reloj. La frase de debajo es lo único que tienes que hacer ahora.</li>
          <li>El botón grande confirma. Primero tocas un nombre, luego confirmas.</li>
          <li>«La aldea» dice quién sigue vivo. Ábrela cuando quieras mirar la mesa.</li>
          <li>Tu rol se abre y se guarda. Nadie más lo ve: no gires la pantalla hacia la mesa.</li>
        </ul>
      </section>

      <section id="como-se-gana" className="panel stack guide">
        <h2>Cómo se gana</h2>
        <ul>
          <li>Gana el pueblo cuando no queda ningún lobo.</li>
          <li>Ganan los lobos cuando igualan o superan al resto de vivos.</li>
          <li>Ganan los enamorados si quedan ellos dos solos.</li>
        </ul>
      </section>

      <section id="roles" className="panel stack guide">
        <h2>Tu rol</h2>
        <p>Toca una ficha para ver qué haces de noche, de día y si mueres.</p>
        <div className="role-index">
          {ROLE_ORDER.map((roleId) => {
            const role = ROLE_CATALOG[roleId];
            const screen = ROLE_SCREEN[roleId];
            return (
              <details key={role.id} className="role-index-card">
                <summary>
                  <img className="role-index-portrait" src={`/roles/${role.id}.jpg`} alt="" />
                  <div>
                    <p className="role-index-team">{TEAM_LABEL[role.team]}</p>
                    <h3>
                      {role.icon} {role.name}
                    </h3>
                  </div>
                </summary>
                <div className="role-index-body stack">
                  <p>{role.description}</p>
                  <p>
                    <strong>Esta noche:</strong> {screen.night}
                  </p>
                  <p>
                    <strong>De día:</strong> {screen.day}
                  </p>
                  <p>
                    <strong>Si mueres:</strong> {screen.ifYouDie}
                  </p>
                </div>
              </details>
            );
          })}
        </div>
      </section>

      <section id="la-mesa" className="panel stack guide">
        <h2>Cuántos hay en la mesa</h2>
        <p>De 5 a 30 jugadores. Los asientos que faltan son aldeanos.</p>
        <ul>
          {ROLE_UNLOCKS.map((row) => (
            <li key={row.from}>
              <strong>{row.label}:</strong> {row.detail}
            </li>
          ))}
        </ul>
        <div className="table-wrap">
          <table className="pack-table">
            <thead>
              <tr>
                <th>Jugadores</th>
                <th>Lobos</th>
              </tr>
            </thead>
            <tbody>
              {WOLF_COUNTS.map((row) => (
                <tr key={row.players}>
                  <td>{row.players}</td>
                  <td>{row.wolves}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="game-master" className="panel stack guide">
        <h2>El Game Master</h2>
        <p>
          Comparte el código o el QR. No juega: conduce la mesa. Abre la noche, el día, la discusión y el voto.
          En el teléfono del jugador no aparecen esos botones.
        </p>
      </section>
    </>
  );
}
