import { useEffect } from "react";
import { Elsewhere } from "@/components/Elsewhere";
import { Hero } from "@/components/Hero";
import { MapPanel } from "@/components/MapPanel";
import { PlacePost } from "@/components/PlacePost";
import { ToTop } from "@/components/ToTop";
import { PLACES } from "@/data/posts";
import { useCurrentId } from "@/lib/useCurrentId";

const IDS = PLACES.map((place) => place.id);

export function App() {
  const current = useCurrentId(IDS);

  // The browser looks for the #place before React has drawn it, so go there now.
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <Hero />
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <MapPanel current={current} />
        <main className="px-5 sm:px-10 lg:px-14 xl:px-20">
          {PLACES.map((place) => (
            <PlacePost key={place.id} place={place} />
          ))}
        </main>
      </div>
      <Elsewhere />
      <footer className="bg-sea px-5 py-10 text-white sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-10 gap-y-3 pr-14 text-lg">
          <p>Photos and words by Nizam Chowdhury.</p>
          <p>
            <a
              className="underline underline-offset-4 hover:text-sand"
              href="https://www.facebook.com/nizam.chowdhury.cs"
            >
              Facebook
            </a>
            <a
              className="ml-6 underline underline-offset-4 hover:text-sand"
              href="https://github.com/NizamChy/my-travel-blog"
            >
              Source code
            </a>
          </p>
        </div>
      </footer>
      <ToTop />
    </>
  );
}
