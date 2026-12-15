import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import PracticeArtwork from "@/components/PracticeArtwork";

type IntroProps = {
  title: string;
  description: React.ReactNode;
  practice?: { slug: string; title: string };
};

export default function ServiceIntro({ title, description, practice }: IntroProps) {
  return (
    <header className="service-intro">
      {practice ? (
        <div className="practice-label">
          <PracticeArtwork slug={practice.slug} />
          <span>{practice.title}</span>
        </div>
      ) : <p className="section-kicker">Frisco · North Texas</p>}
      <h1>{title}</h1>
      <p className="service-description">{description}</p>
      <div className="service-actions">
        <Button href="/consultation?view=schedule">Schedule a free consultation</Button>
        <Link href="/consultation?view=message" className="text-link">Contact us <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </header>
  );
}
