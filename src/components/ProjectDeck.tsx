"use client";

import { useCardDeck } from "./useCardDeck";
import Image from "next/image";
import { SlideLink as Link } from "./SlideLink";
import { ArrowRight } from "lucide-react";
import { featured, github, projects } from "@/lib/portfolio";
import { countLabel, ExternalLink } from "./PortfolioLinks";

export function ProjectDeck() {
  const { index, select, deckProps, cardProps } = useCardDeck(featured.length);
  const deck = deckProps.ref;

  return (
    <div className="spread">
      <section>
        <div className="pair heading">
          <h2>Selected projects</h2>
          <span className="mono swipe-hint">Tap or swipe</span>
        </div>
        <div
          className="deck" id="selected-project" {...deckProps}
          aria-live="polite" aria-atomic="true"
          role="group" aria-label="Selected projects. Tap, swipe or use the left and right arrow keys."
        >
          {featured.map(({ id, blurb }, i) => {
            const project = projects[id];
            return (
              <article
                key={id} className="cover" {...cardProps(i)}
              >
                <span className="mono number">{countLabel(i, featured.length)}</span>
                <div className="plate">
                  <Image src={"/projects/" + id + ".svg"} alt="" fill className={id} unoptimized draggable={false} />
                </div>
                <div className="copy">
                  <h3>{project.name}</h3>
                  <p>{blurb}</p>
                  <ExternalLink className="source" href={github + "/" + project.repo}>View on GitHub</ExternalLink>
                </div>
              </article>
            );
          })}
        </div>
        <Link href="/projects" className="more">Explore all projects <ArrowRight aria-hidden /></Link>
      </section>
      <div className="aside">
        <section>
          <div className="heading"><h2>Research</h2></div>
          <p>When a language model pulls in misleading documents, does its answer change? I built a test harness to find out.</p>
          <ExternalLink className="source" href={github + "/" + projects.rag.repo}>{projects.rag.name}</ExternalLink>
        </section>
        <section className="shelf">
          <h2>Also on my desk</h2>
          {featured.filter(item => item !== featured[index]).map((item, slot) => (
            <button
              className="other"
              key={slot}
              aria-controls="selected-project"
              onClick={() => {
                select(featured.indexOf(item));
                if (deck.current && deck.current.getBoundingClientRect().top < 0) {
                  deck.current.scrollIntoView({ block: "nearest" });
                }
              }}
            >
              <span className="stamp">
                <Image src={"/projects/" + (item.id === "esp32" ? "chip" : item.id) + ".svg"} className={item.id} alt="" width={24} height={24} unoptimized />
              </span>
              <span><strong>{projects[item.id].name}</strong><small>{item.caption}</small></span>
            </button>
          ))}
        </section>
      </div>
    </div>
  );
}
