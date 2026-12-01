import { Link, createFileRoute } from "@tanstack/react-router";
import { Invitation } from "../features/invitation/Invitation";

export const Route = createFileRoute("/invitacion")({
  head: () => ({
    meta: [{ title: "Noche de Werewolf · Invitación" }],
  }),
  component: InvitationPage,
});

function InvitationPage() {
  return (
    <main className="shell stack">
      <Link to="/" className="back-link">
        Volver
      </Link>
      <Invitation />
    </main>
  );
}
