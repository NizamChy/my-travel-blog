import type { Post } from "@/data/posts";
import { longDate } from "@/lib/date";

export function PostLink({ post, about, video }: { post: Post; about: string; video?: boolean }) {
  return (
    <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-lg">
      <a
        href={post.url}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-sea underline decoration-2 underline-offset-4 hover:text-hill"
      >
        {video ? "Watch it on Facebook" : "See the post on Facebook"}
        <span className="sr-only">: {about} (opens in a new tab)</span>
      </a>
      <span className="text-soft">
        Posted <time dateTime={post.posted}>{longDate(post.posted)}</time>
      </span>
    </p>
  );
}
