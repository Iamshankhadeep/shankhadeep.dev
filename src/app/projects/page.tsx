import Image from "next/image";
import Film from "@/components/Film";
import { projects } from "@/data/projects";
export const metadata = { title: "Selected work · Shankhadeep Dey" };
const scenes = [
  [
    "stillwave",
    "Stillwave",
    "Listen to a photograph. Its colors, contours and textures become a piece of music you can remix in your browser.",
    "/stillwave/share.jpg",
  ],
  [
    "carrying-city",
    "The Carrying City",
    "Unfold a suitcase into a mechanical city. Scrub through the gears or switch to street level.",
    "/images/carrying-city.jpg",
  ],
  [
    "mayura",
    "Mayura",
    "Orbit a luminous peacock in a forest pool. Change the display of its train as it walks.",
    "/mayura/share.jpg",
  ],
  [
    "dwarka",
    "Dwarka",
    "Explore the harbour from different viewpoints or watch the film.",
    "/dwarka/harbour.jpg",
  ],
];
export default function Projects() {
  return (
    <>
      <h1>Selected work</h1>
      <p className="lead">
        Most of my work starts with a question about video. A few projects
        started with something I wanted on my own computer.
      </p>
      <Film slug="094-lighthouse" title="Lighthouse" />
      <a href="/100-films" className="entry">
        One Hundred Films in Code ↗
      </a>
      <div id="scenes">
        {scenes.map(([slug, name, desc, image]) => (
          <a key={slug} href={"/" + slug} className="entry scene">
            <Image unoptimized src={image} width={208} height={135} alt="" />
            <span>
              {name} ↗<small>{desc}</small>
            </span>
          </a>
        ))}
      </div>
      <section>
        <h2>Software &amp; open source</h2>
        {projects.map((p) => (
          <div key={p.id} className="entry">
            {p.liveUrl ? <a href={p.liveUrl}>{p.title} ↗</a> : p.title}
            <small>{p.description}</small>
            <details>
              <summary>Project details</summary>
              <p>{p.technologies.join(" · ")}</p>
              <ul>
                {p.features?.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {p.repoUrl && <a href={p.repoUrl}>Source code ↗</a>}
            </details>
          </div>
        ))}
      </section>
    </>
  );
}
