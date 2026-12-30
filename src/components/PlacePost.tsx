import { Caption } from "@/components/Caption";
import { PostLink } from "@/components/PostLink";
import type { Place, Post } from "@/data/posts";

function Photo({ photo }: { photo: Post["photo"] }) {
  const tall = photo.height > photo.width;
  return (
    <img
      src={`/photos/${photo.file}`}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      className={`h-auto w-full rounded-md ${tall ? "max-w-md" : "max-w-[50rem]"}`}
    />
  );
}

function Words({ post }: { post: Post }) {
  if (!post.caption) return null;
  return (
    <div className="rounded-md bg-mist px-5 py-4">
      <Caption post={post} />
    </div>
  );
}

export function PlacePost({ place }: { place: Place }) {
  return (
    <article id={place.id} className="py-12 lg:py-20">
      <Photo photo={place.photo} />
      <div className="max-w-[38rem]">
        <h2 className="wide mt-6 text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
          {place.name}
        </h2>
        <p className="mt-2 text-xl text-soft">
          <span lang="bn">{place.bangla}</span>
          {place.area !== place.name && <>, {place.area}</>}
        </p>
        <p className="mt-5 mb-5 text-xl leading-relaxed">{place.about}</p>
        <Words post={place} />
        <PostLink post={place} about={place.name} video={place.video} />
      </div>
      {place.more?.map((post) => (
        <div key={post.id} className="mt-10">
          <Photo photo={post.photo} />
          <div className="mt-5 max-w-[38rem]">
            <Words post={post} />
            <PostLink post={post} about={post.photo.alt} />
          </div>
        </div>
      ))}
    </article>
  );
}
