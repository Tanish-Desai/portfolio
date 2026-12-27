import { SlideLink as Link } from "@/components/SlideLink";
import { StackReels } from "@/components/StackReels";
import { ArrowRight } from "lucide-react";
import { ExternalLink } from "@/components/PortfolioLinks";
import { ProjectIndex } from "@/components/ProjectIndex";
import { github, otherProjects } from "@/lib/portfolio";

export const metadata = {
  title: "Projects",
  description: "Research, embedded systems, Linux utilities and creative coding projects by Tanish Desai.",
};

export default function Projects() {
  return (
    <>
      <div className="projects-intro">
        <div>
          <h1>Projects<span>.</span></h1>
          <p>Some started as research questions. Others started because my laptop was too loud.</p>
        </div>
        <StackReels />
      </div>
      <div className="pair index-label mono">
        <span>SELECTED WORK</span>
        <ExternalLink href={github + "?tab=repositories"}>All repositories</ExternalLink>
      </div>
      <ProjectIndex />
      <details className="fold">
        <summary>Other projects</summary>
        <div className="profiles">
          {otherProjects.map(([name, repo]) => (
            <ExternalLink key={repo} href={github + "/" + repo}>{name}</ExternalLink>
          ))}
        </div>
      </details>
      <p className="projects-end">Looking for my games? <Link href="/arcade">Enter the arcade <ArrowRight aria-hidden /></Link></p>
    </>
  );
}
