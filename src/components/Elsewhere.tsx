import { Caption } from "@/components/Caption";
import { PostLink } from "@/components/PostLink";
import { ELSEWHERE } from "@/data/posts";

export function Elsewhere() {
  return (
    <section className="bg-mist px-5 py-16 sm:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="wide text-4xl leading-none font-extrabold tracking-tight sm:text-5xl">
          Not on the map
        </h2>
        <p className="mt-4 max-w-xl text-xl leading-relaxed text-soft">
          These posts don’t say exactly where the photos were taken.
        </p>
        <ul className="mt-10 gap-8 sm:columns-2 lg:columns-3">
          {ELSEWHERE.map((post) => (
            <li key={post.id} className="mb-10 break-inside-avoid">
              <img
                src={`/photos/${post.photo.file}`}
                alt={post.photo.alt}
                width={post.photo.width}
                height={post.photo.height}
                loading="lazy"
                className="mb-4 h-auto w-full rounded-md"
              />
              <Caption post={post} />
              <PostLink post={post} about={post.photo.alt} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
