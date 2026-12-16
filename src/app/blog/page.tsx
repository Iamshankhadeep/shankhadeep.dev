import type { Metadata } from "next";

import Writing from "@/components/Writing";

export const metadata: Metadata = {
  title: "Blog - Shankhadeep Dey",
  description:
    "Technical notes, benchmarks, and engineering write-ups by Shankhadeep Dey.",
  openGraph: {
    title: "Blog - Shankhadeep Dey",
    description:
      "Technical notes, benchmarks, and engineering write-ups by Shankhadeep Dey.",
    url: "https://shankhadeep.dev/blog",
    type: "website",
  },
};

export default function Blog() {
  return (
    <>
      <h1>Writing</h1>
      <p className="lead">
        Notes from training models, making films and running benchmarks on my
        laptop.
      </p>
      <Writing />
    </>
  );
}
