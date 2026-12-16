import Link from "next/link";
import Writing from "@/components/Writing";
import Film from "@/components/Film";

export default function Home() {
  return (
    <>
      <h1>Hello, I’m Shankhadeep.</h1>
      <p className="lead">
        I’m a software engineer in West Bengal, India. I like making things that
        move, and building the tools that let other people do the same.
      </p>
      <Film slug="097-paper-planes" title="Paper Planes" />
      <div className="spread ruled">
        <a href="/100-films">Browse all 100 films ↗</a>
        <Link href="/projects#scenes">Explore the 3D scenes ↗</Link>
      </div>
      <div className="letter">
        <p>
          At Sync Labs, I worked on an AI lip-sync editor. Before that, I built
          a transcript editor at Camcorder and helped add more ways to render
          video in Remotion.
        </p>
        <p>
          Recently, I taught a language model to draw short films in ink. It got
          surprisingly good at shrimp. Sunflowers were harder.
        </p>
      </div>
      <div className="spread">
        <Link href="/resume#experience">Experience &amp; skills ↗</Link>
        <a href="/resume_shankhadeep.pdf" download>
          Download résumé ↓
        </a>
      </div>
      <Writing recent />
    </>
  );
}
