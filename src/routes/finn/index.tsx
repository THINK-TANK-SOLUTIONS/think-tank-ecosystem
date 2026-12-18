import { createFileRoute } from "@tanstack/react-router";
import { FLAGSHIP_DESCRIPTION, FLAGSHIP_TITLE, FINN_SCHEMA, FoundryFlagship } from "@/components/finn/flagship";
import architectCss from "@/components/finn/architect.css?url";
const canonical = "https://foundry-finn.vercel.app/";
const image=canonical+"finn-architect/banner.webp";
export const Route = createFileRoute("/finn/")({
  head: () => ({
    meta: [
      { title: FLAGSHIP_TITLE },
      { name: "description", content: FLAGSHIP_DESCRIPTION },
      { name: "theme-color", content: "#08182c" },
      { property: "og:title", content: FLAGSHIP_TITLE },
      { property: "og:description", content: FLAGSHIP_DESCRIPTION },
      { property: "og:url", content: canonical },
      { property: "og:type", content: "website" },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: "Foundry Finn, AI Business Architect" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "stylesheet", href: architectCss },{rel:"canonical",href:canonical},{rel:"icon",href:"/finn-architect/monogram.webp",type:"image/webp"}],
    scripts: [{type:"application/ld+json",children:FINN_SCHEMA}],
  }),
  component: () => <FoundryFlagship home="/finn/" />,
});
