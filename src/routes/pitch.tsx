import { createFileRoute } from "@tanstack/react-router";
import { PitchDeck } from "@/components/showcase/pitch-deck";

export const Route = createFileRoute("/pitch")({
  validateSearch: (s: Record<string, unknown>) => ({
    slide: Number(s["slide"]) || 1,
    print: s["print"] ? 1 : undefined,
  }),
  head: () => ({ meta: [{ title: "Моё звено — презентация" }, { name: "description", content: "Продающая презентация «Моё звено»: проблема, выгоды, как начать." }] }),
  component: PitchPage,
});

function PitchPage() {
  const { slide, print } = Route.useSearch();
  const navigate = Route.useNavigate();
  return <PitchDeck slide={slide} print={!!print} onChange={(n) => navigate({ to: ".", search: (p) => ({ ...p, slide: n }), replace: true })} />;
}
