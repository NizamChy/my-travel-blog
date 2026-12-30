import { Caption } from "@/components/Caption";
import { PostLink } from "@/components/PostLink";
import type { Place } from "@/data/posts";

export function PlacePost({ place }: { place: Place }) {
  const { photo } = place;
  const tall = photo.height > photo.width;

  return (
    <article id={place.id} className="py-12 lg:py-20">
      <img
        src={`/photos/${photo.file}`}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        className={`h-auto rounded-md ${tall ? "w-full max-w-md" : "w-full max-w-[50rem]"}`}
      />
      <div className="max-w-[38rem]">
        <h2 className="wide mt-6 text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
          {place.name}
        </h2>
        <p className="mt-2 text-xl text-soft">
          <span lang="bn">{place.bangla}</span>
          {place.area !== place.name && <>, {place.area}</>}
        </p>
        <p className="mt-5 mb-5 text-xl leading-relaxed">{place.about}</p>
        <div className="rounded-md bg-mist px-5 py-4">
          <Caption post={place} />
        </div>
        <PostLink post={place} about={place.name} video={place.video} />
      </div>
    </article>
  );
}
