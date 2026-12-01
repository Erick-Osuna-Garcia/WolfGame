import type { GameMasterView, PlayerView } from "@werewolf/shared";
import { momentTitle } from "./phase";

export function gmNarration(view: GameMasterView): { kicker: string; title: string; story: string } {
  const title = momentTitle(view.phase, view.round);
  const living = view.players.filter((player) => player.alive).length;
  const dead = view.publicDeaths;

  if (view.phase === "LOBBY") {
    return {
      kicker: "Antes de empezar",
      title: "El pueblo se reúne",
      story: `${view.playerCount} personas han llegado a la aldea. Cuando el grupo esté completo, reparte los roles y empieza. Todavía no ha pasado nada.`,
    };
  }
  if (view.phase === "ROLE_REVEAL") {
    return {
      kicker: "Prólogo",
      title: "Cada uno conoce su secreto",
      story: "Las cartas ya están en la mesa. Nadie debe mostrar la suya. Cuando todos hayan leído, puedes abrir la primera noche.",
    };
  }
  if (view.phase === "NIGHT") {
    const pending = view.pendingActions.filter((action) => action.status === "pending");
    const wait =
      pending.length > 0
        ? ` En la oscuridad aún deben cumplir su función: ${pending.map((item) => item.label.toLowerCase()).join(", ")}.`
        : " Los roles activos de esta noche ya actuaron. Puedes amanecer cuando quieras.";
    return {
      kicker: `Noche ${Math.max(view.round, 1)}`,
      title: "El pueblo duerme",
      story: `Es de noche. Cierren los ojos.${wait}`,
    };
  }
  if (view.phase === "DAY") {
    const dawn =
      dead.length === 0
        ? "El pueblo despierta. Nadie ha muerto. Todavía no ha pasado nada visible."
        : `El pueblo despierta. ${dead.map((item) => nameOf(view, item.playerId)).join(" y ")} no están.`;
    return { kicker: `Día ${Math.max(view.round, 1)}`, title: "Amanece", story: dawn };
  }
  if (view.phase === "DISCUSSION") {
    return {
      kicker: `Día ${Math.max(view.round, 1)}`,
      title: "La plaza discute",
      story: `Hay ${living} vivos. Hablen. El Game Master marcará cuándo abrir la votación.`,
    };
  }
  if (view.phase === "VOTING") {
    return {
      kicker: `Día ${Math.max(view.round, 1)}`,
      title: "El pueblo vota",
      story: `Votación secreta. ${view.voting?.confirmedCount ?? 0} de ${view.voting?.livingCount ?? living} ya confirmaron.`,
    };
  }
  if (view.phase === "VOTING_RESULTS") {
    return {
      kicker: `Día ${Math.max(view.round, 1)}`,
      title: "Se lee el veredicto",
      story: "Los votos están cerrados. Ejecuta el resultado cuando quieras anunciarlo en voz alta.",
    };
  }
  return {
    kicker: "Final",
    title: view.winner === "VILLAGE" ? "Gana el pueblo" : view.winner === "WEREWOLF" ? "Ganan los lobos" : "Ganan los enamorados",
    story: "La aldea ya tiene un ganador. Puedes releer las noches anteriores para contar cómo llegó hasta aquí.",
  };
}

export function playerNarration(view: PlayerView): { kicker: string; title: string; story: string } {
  const title = momentTitle(view.phase, view.round);
  if (!view.you.alive) {
    return {
      kicker: title,
      title: "Observas en silencio",
      story: "Has sido eliminado. Ya no votas ni usas habilidades. Escucha la mesa.",
    };
  }
  if (view.phase === "NIGHT") {
    return {
      kicker: `Noche ${Math.max(view.round, 1)}`,
      title: view.legalActions.length > 0 ? "Te toca actuar" : "Cierra los ojos",
      story:
        view.legalActions.length > 0
          ? "La noche te llama. Haz solo lo que tu rol permite, en silencio."
          : "No te toca esta noche. Espera a que el pueblo despierte.",
    };
  }
  if (view.phase === "DAY") {
    const quiet = view.publicDeaths.length === 0;
    return {
      kicker: `Día ${Math.max(view.round, 1)}`,
      title: quiet ? "Amanece en calma" : "Amanece con ausencia",
      story: quiet
        ? "Es de día. Todavía no ha pasado nada. Mira a los demás y espera la discusión."
        : "Alguien no amaneció. Lee el anuncio y prepárate para hablar.",
    };
  }
  if (view.phase === "DISCUSSION") {
    return { kicker: title, title: "Es hora de hablar", story: "Discute con la mesa. No muestres tu tarjeta." };
  }
  if (view.phase === "VOTING") {
    return { kicker: title, title: "Voto secreto", story: "Elige con cuidado. Tu voto no se muestra a los demás." };
  }
  if (view.phase === "ROLE_REVEAL") {
    return { kicker: "Tu secreto", title: "Lee tu rol", story: "Nadie más debe ver esta tarjeta. Guárdala para toda la partida." };
  }
  if (view.phase === "GAME_OVER") {
    return { kicker: "Final", title: "La partida terminó", story: "Mira el ganador y, si quieres, tu rol otra vez." };
  }
  return { kicker: title, title: title, story: "Sigue lo que ocurre en la mesa." };
}

export function nowInstruction(view: PlayerView): string {
  if (!view.you.alive && !view.legalActions.some((action) => action.abilityId === "hunter_shoot")) {
    return "Has sido eliminado. Solo escuchas.";
  }
  if (view.legalActions.some((action) => action.abilityId === "hunter_shoot")) {
    return "Elige a quién disparar y confirma. Tienes poco tiempo.";
  }
  if (view.phase === "NIGHT") {
    const actions = view.legalActions.filter((action) => action.abilityId !== "hunter_shoot");
    if (actions.length === 0) return "Esta noche no tocas nada. Espera el día.";
    if (actions.some((action) => action.abilityId === "witch_heal" || action.abilityId === "witch_poison" || action.abilityId === "witch_pass")) {
      return "Elige curar, envenenar o pasar. Luego confirma.";
    }
    if (actions.some((action) => action.abilityId === "little_girl_peek")) {
      return "Puedes pedir mirar. Toca el botón si te atreves.";
    }
    if (actions.some((action) => action.abilityId === "cupid_link")) {
      return "Toca a dos personas distintas y confirma.";
    }
    if (actions.some((action) => action.requiresTarget)) {
      return "Toca un nombre y confirma.";
    }
    return "Toca el botón de tu acción.";
  }
  if (view.phase === "VOTING") {
    if (view.voting?.hasVoted && !view.voting.canChange) {
      return "Tu voto ya quedó registrado. Espera el recuento.";
    }
    return "Elige a quién eliminar. Tu voto no se muestra.";
  }
  if (view.phase === "DISCUSSION") return "Habla con la mesa. No enseñes tu tarjeta.";
  if (view.phase === "ROLE_REVEAL") return "Lee tu rol. Nadie más debe verlo. Luego guárdalo.";
  if (view.phase === "DAY") return "Lee quién falta. Espera a que se abra la discusión.";
  if (view.phase === "VOTING_RESULTS") return "Espera el veredicto. El Game Master lo anuncia.";
  if (view.phase === "GAME_OVER") return "La partida terminó. Mira quién ganó.";
  return "Sigue lo que ocurre en la mesa.";
}

export function roleNowLine(view: PlayerView): string {
  const role = view.you.role;
  if (!role) return "Aún no tienes rol.";
  if (!view.you.alive) return "Has sido eliminado. Solo escuchas.";
  if (view.phase === "NIGHT") {
    return view.legalActions.length > 0 ? "Esta noche te toca actuar." : "Esta noche no tocas nada.";
  }
  if (view.phase === "VOTING") return "De día votas en secreto.";
  if (view.phase === "DISCUSSION") return "De día hablas. No enseñes esta tarjeta.";
  return role.instructions;
}

function nameOf(view: GameMasterView, id: string) {
  return view.players.find((player) => player.id === id)?.name ?? "Alguien";
}

export function formatLongDate(date = new Date()): string {
  return date.toLocaleDateString("es-MX", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
