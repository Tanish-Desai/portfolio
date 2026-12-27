"use client";

import Image from "next/image";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { github, projects, type ProjectId } from "@/lib/portfolio";
import { ExternalLink } from "./PortfolioLinks";

export function ProjectIndex() {
  const [active, setActive] = useState<ProjectId | null>("pakshi");
  return (
    <div className="index">
      {(Object.keys(projects) as ProjectId[]).map((id, i) => {
        const project = projects[id];
        const open = active === id;
        return (
          <article key={id}>
            <h2>
              <button
                aria-expanded={open}
                aria-controls={"project-" + id}
                onClick={event => {
                  const row = event.currentTarget;
                  setActive(open ? null : id);
                  requestAnimationFrame(() => {
                    if (row.getBoundingClientRect().top < 0) row.scrollIntoView();
                  });
                }}
              >
                <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                {project.name}
                <span className="kind">{project.category}</span>
                {open ? <Minus aria-hidden /> : <Plus aria-hidden />}
              </button>
            </h2>
            <div className="detail" id={"project-" + id} hidden={!open}>
              <div className="plate">
                <Image src={"/projects/" + id + ".svg"} alt="" fill className={id} unoptimized />
              </div>
              <div>
                <p>{project.description}</p>
                <span className="mono">{project.tech}</span>
                <ExternalLink href={github + "/" + project.repo} className="source">View on GitHub</ExternalLink>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
