"use client";
import { useState } from "react";
import { experiences } from "@/data/experience";
import { skillCategories } from "@/data/skills";

export default function InteractiveResume() {
  const [preview, setPreview] = useState(false);
  const pdf = "/resume_shankhadeep.pdf";
  return (
    <div className="resume" id="overview">
      <h1>Shankhadeep Dey</h1>
      <p className="lead">Software Engineer · West Bengal, India</p>
      <div className="links">
        <button aria-expanded={preview} onClick={() => setPreview(!preview)}>
          {preview ? "Hide" : "View"} PDF
        </button>
        <a href={pdf} download>
          Download PDF ↓
        </a>
        <button onClick={() => window.print()}>Print</button>
      </div>
      {preview && (
        <iframe
          title="Shankhadeep Dey résumé"
          src={pdf}
          className="w-full h-[75vh]"
        />
      )}
      <nav aria-label="Résumé sections" className="ruled links">
        {["Overview", "Experience", "Skills", "Achievements"].map((x) => (
          <a key={x} href={"#" + x.toLowerCase()}>
            {x}
          </a>
        ))}
      </nav>
      <div id="experience">
        {experiences.map((e, i) => (
          <details className="entry" key={e.id} open={i === 0}>
            <summary>
              {e.company}
              <small>
                {e.title} · {e.startDate} – {e.endDate}
              </small>
            </summary>
            <ul>
              {e.responsibilities.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <small>{e.technologies.join(" · ")}</small>
          </details>
        ))}
      </div>
      <section id="skills">
        <h2>Skills</h2>
        {skillCategories.map((s) => (
          <p key={s.title}>
            <strong>{s.title}</strong> ·{" "}
            {s.skills.map((t) => t.name).join(", ")}
          </p>
        ))}
      </section>
      <section id="achievements">
        <h2>Achievements</h2>
        <p>
          I won the campus round of Codersbit in 2018, placed third in Inspiria
          Coder of the Campus and finished 94th out of 2,914 in HackerRank
          HourRank 26. I also received the Swami Vivekananda Scholarship.
        </p>
        <p>
          My <a href="/projects">open source work</a> includes contributions to
          Remotion, CCSeva and Claude Code Directory.
        </p>
      </section>
    </div>
  );
}
