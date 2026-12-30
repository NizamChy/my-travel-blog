import type { Post } from "@/data/posts";

const BANGLA = /[\u0980-\u09ff]/;

/** The words of the post, with the English under a Bangla one. */
export function Caption({ post }: { post: Post }) {
  if (!post.caption) return null;
  return (
    <>
      <blockquote
        lang={BANGLA.test(post.caption) ? "bn" : "en"}
        className="text-xl leading-relaxed font-medium"
      >
        {post.caption}
      </blockquote>
      {post.english && <p className="mt-1.5 text-lg leading-relaxed text-soft">{post.english}</p>}
    </>
  );
}
