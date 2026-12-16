import Link from "next/link";
export const metadata = { title: "About · Shankhadeep Dey" };
export default function About() {
  return (
    <>
      <h1>A little about me</h1>
      <p className="lead">
        I live in West Bengal, India. I’ve spent much of the last few years
        working on what happens between pressing Play and clicking Export.
      </p>
      <div className="letter">
        <p>
          At Remotion, I worked on playing React compositions in a browser and
          rendering them with FFmpeg. At Camcorder, I worked on an editor where
          you could cut video by deleting words from a transcript.
        </p>
        <p>
          At Sync Labs, I worked on a lip-sync agent. By looking at the footage,
          we could decide when to ask the user to choose a speaker.
        </p>
        <p>
          My own experiments go in the other direction. I start with words and
          see{" "}
          <Link href="/blog/training-a-9b-model-to-make-videos-with-code">
            what I can get a program to draw
          </Link>
          .
        </p>
      </div>
    </>
  );
}
