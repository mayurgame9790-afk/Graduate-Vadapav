import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Location } from "@/components/site/Location";
import { MenuSection } from "@/components/site/MenuSection";
import { Reviews } from "@/components/site/Reviews";

const title = "Graduate Vadapav – Gangapur Road, Nashik | The Taste That Brings You Back";
const description =
  "Flavourful Vada Pav varieties, fresh food and affordable prices at Graduate Vadapav, Gangapur Road, opposite KBT Circle, Nashik. Rated 4.4 on Google.";

// No og:image here: the hero is a bundled asset with a relative URL, so hosting supplies the preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Gallery />
        <Reviews />
        <Location />
      </main>
      <Footer />
    </>
  );
}
