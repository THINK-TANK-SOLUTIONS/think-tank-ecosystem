import { createFileRoute } from "@tanstack/react-router";
import {
  FLAGSHIP_DESCRIPTION,
  FLAGSHIP_TITLE,
  FoundryFlagship,
} from "@/components/finn/flagship";
import finnCss from "@/components/finn/finn.css?url";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: FLAGSHIP_TITLE },
      { name: "description", content: FLAGSHIP_DESCRIPTION },
      { name: "theme-color", content: "#faf6ed" },
    ],
    links: [{ rel: "stylesheet", href: finnCss }],
  }),
  component: () => <FoundryFlagship home="/" />,
});
