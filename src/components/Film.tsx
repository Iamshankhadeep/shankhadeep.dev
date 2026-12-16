import Image from "next/image";
export default function Film({ slug, title }: { slug: string; title: string }) {
  return (
    <figure className="film">
      <a href={`/100-films/html/${slug}.html`}>
        <Image
          src={`/100-films/posters/${slug}.jpg`}
          width={800}
          height={450}
          alt={title}
          priority
          unoptimized
        />
        <span className="spread">
          <span>
            {title}, film {Number(slug.slice(0, 3))} of 100
          </span>
          Watch film ↗
        </span>
      </a>
    </figure>
  );
}
