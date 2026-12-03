import type { Metadata } from "next";
import { Hero } from "@/components/hero";
import { MainEvent } from "@/components/main-event";
import { ProjectIndex } from "@/components/project-index";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Preloader } from "@/components/preloader";
import { JsonLd } from "@/components/json-ld";
import { graph, profilePageSchema } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph(profilePageSchema())} />
      <Preloader />
      <main>
        <Hero />
        <MainEvent />
        <ProjectIndex />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
