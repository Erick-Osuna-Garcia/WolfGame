import type { RoleId, Team } from "@werewolf/shared";

export const ROLE_ORDER: RoleId[] = [
  "werewolf",
  "villager",
  "seer",
  "witch",
  "hunter",
  "protector",
  "little_girl",
  "cupid",
];

export const TEAM_LABEL: Record<Team, string> = {
  WEREWOLF: "Manada",
  VILLAGE: "Aldea",
  NEUTRAL: "Neutral",
};

export type RoleScreenCopy = {
  night: string;
  day: string;
  ifYouDie: string;
};

export const ROLE_SCREEN: Record<RoleId, RoleScreenCopy> = {
  villager: {
    night: "No tocas nada. Espera a que amanezca.",
    day: "Habla y vota. No enseñes tu tarjeta.",
    ifYouDie: "Sales del juego. Escuchas la mesa.",
  },
  werewolf: {
    night: "Toca un vivo y confirma. Gana el nombre con más votos de la manada. Un empate deja la noche sin víctima.",
    day: "Habla como si fueras del pueblo. Vota.",
    ifYouDie: "Los otros lobos siguen. Tú solo escuchas.",
  },
  seer: {
    night: "Toca a un vivo para ver si es hombre lobo. Es opcional: puedes pasar la noche sin mirar.",
    day: "Usa lo que viste para orientar al pueblo, sin mostrar tu tarjeta.",
    ifYouDie: "Sales del juego. Escuchas la mesa.",
  },
  witch: {
    night: "Ves a la víctima de los lobos. Puedes curar, envenenar, ambas o pasar. Cada poción es de un solo uso.",
    day: "Habla y vota con el pueblo. No enseñes tu tarjeta.",
    ifYouDie: "Si te queda alguna poción, ya no la puedes usar.",
  },
  hunter: {
    night: "No tocas nada. Espera a que amanezca.",
    day: "Habla y vota. Tu disparo no es de día: es al morir.",
    ifYouDie: "Tienes 30 segundos para tocar un vivo y confirmar. Si se acaba el tiempo, mueres sin disparar.",
  },
  protector: {
    night: "Toca a un vivo para cubrirlo. No puedes repetir la misma persona dos noches seguidas. Solo anula el ataque de los lobos.",
    day: "Habla y vota. No enseñes tu tarjeta.",
    ifYouDie: "Sales del juego. Escuchas la mesa.",
  },
  little_girl: {
    night: "Puedes pedir mirar a los lobos. El Game Master decide si te descubren. Si te ven, mueres al amanecer. Si no, conoces a la manada.",
    day: "Si saliste a salvo, usa lo que viste. No enseñes tu tarjeta.",
    ifYouDie: "Si te descubrieron al mirar, mueres al amanecer. Si mueres de otro modo, solo escuchas.",
  },
  cupid: {
    night: "Solo la primera noche: toca a dos personas distintas y confirma. Si una muere, la otra muere.",
    day: "Habla y vota. No enseñes tu tarjeta.",
    ifYouDie: "El enlace sigue. Los enamorados ganan si quedan ellos dos solos.",
  },
};

export const WOLF_COUNTS = [
  { players: "5–6", wolves: 1 },
  { players: "7–9", wolves: 2 },
  { players: "10–12", wolves: 3 },
  { players: "13–17", wolves: 4 },
  { players: "18–22", wolves: 5 },
  { players: "23–30", wolves: 6 },
] as const;

export const ROLE_UNLOCKS = [
  { from: 5, label: "Siempre", detail: "Lobos, vidente y bruja." },
  { from: 6, label: "Desde 6", detail: "Se suma el cazador." },
  { from: 7, label: "Desde 7", detail: "Se suma Cupido." },
  { from: 8, label: "Desde 8", detail: "Se suman la niña y el protector." },
] as const;
