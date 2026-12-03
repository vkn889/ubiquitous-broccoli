import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { ProjectIndex } from "@/components/project-index";
import { JsonLd } from "@/components/json-ld";
import {
  graph,
  webPageSchema,
  breadcrumbSchema,
  projectsItemListSchema,
} from "@/lib/structured-data";
import { siteConfig } from "@/data/site-config";

const description = `Projects by ${siteConfig.name}: startups, research, websites and games, from shipped to planned.`;

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    url: `${siteConfig.url}/projects`,
    title: `Projects | ${siteConfig.name}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${siteConfig.name}`,
    description,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={graph(
          {
            ...webPageSchema({
              path: "/projects",
              name: `Projects | ${siteConfig.name}`,
              description,
            }),
            "@type": "CollectionPage",
            mainEntity: projectsItemListSchema(),
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        )}
      />
      <main className="pt-16">
        <ProjectIndex
          groups={["startups", "research", "web", "games"]}
          heading="All projects"
          sub="Every specimen on the bench, from live products to ideas still on the whiteboard."
        />
      </main>
      <Footer />
    </>
  );
}
