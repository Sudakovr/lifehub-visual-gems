import { createFileRoute } from "@tanstack/react-router";
import { ShowcaseScreen } from "@/components/showcase/showcase-screen";

export const Route = createFileRoute("/showcase")({
  head: () => ({
    meta: [
      { title: "Моё звено — все дела в одной цепи" },
      { name: "description", content: "Коротко о LifeHub: день, проекты, задачи, поиск и ИИ, а также принципы и устройство дизайн-системы." },
      { property: "og:title", content: "Моё звено — все дела в одной цепи" },
      { property: "og:description", content: "Возможности LifeHub и то, как устроен его дизайн." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShowcaseScreen,
});
