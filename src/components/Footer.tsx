import Link from "next/link";
import { personalInfo } from "@/data/personalInfo";
export default function Footer() {
  return (
    <footer>
      <Link href="/contact" className="signature">
        Say hello ↗
      </Link>
      <div className="links">
        {personalInfo.socialLinks.slice(0, 2).map((link) => (
          <a key={link.name} href={link.url}>
            {link.name}
          </a>
        ))}
      </div>
    </footer>
  );
}
