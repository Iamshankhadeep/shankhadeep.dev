import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";
export default function Writing({ recent = false }: { recent?: boolean }) {
  return (
    <section>
      <h2>{recent ? "Recent writing" : "2026"}</h2>
      {blogPosts.map((post) => (
        <Link key={post.slug} href={post.href} className="entry post">
          <span>{post.title}</span>
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-GB", {
              month: recent ? "short" : "long",
              year: "numeric",
              day: recent ? undefined : "numeric",
              timeZone: "UTC",
            })}
          </time>
        </Link>
      ))}
    </section>
  );
}
