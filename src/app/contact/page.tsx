import { personalInfo } from "@/data/personalInfo";
export const metadata = { title: "Contact · Shankhadeep Dey" };
export default function Contact() {
  return (
    <>
      <h1>Say hello</h1>
      <p className="lead">
        If you’re working on a video tool, have a question about something I
        wrote, or want to compare experiments, I’d love to hear from you.
      </p>
      <p className="letter">
        <a href={`mailto:${personalInfo.email}`}>{personalInfo.email} ↗</a>
      </p>
      <section>
        <a className="entry" href="https://cal.com/iamshankhadeep/30min">
          Schedule a call ↗<small>30 minutes on Cal.com</small>
        </a>
        {personalInfo.socialLinks.map((link) => (
          <a className="entry" key={link.name} href={link.url}>
            {link.name} ↗
          </a>
        ))}
      </section>
    </>
  );
}
