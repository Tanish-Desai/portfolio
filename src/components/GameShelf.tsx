"use client";

import Image from "next/image";
import { useCardDeck } from "./useCardDeck";
import { games } from "@/lib/games";
import { github } from "@/lib/portfolio";
import { countLabel, ExternalLink } from "./PortfolioLinks";

export function GameShelf() {
  const { index, select, deckProps, cardProps } = useCardDeck(games.length);

  return (
    <section className="game-shelf" aria-label="Featured games">
      <div className="deck game-deck" id="game-preview" {...deckProps}
        role="group" aria-label="Games. Tap, swipe or use the left and right arrow keys."
        aria-live="polite" aria-atomic="true">
        {games.map((game, i) => (
          <article key={game.id} className="cover scene" {...cardProps(i)}>
            <Image src={"/arcade/" + game.id + ".png"} alt="" width={360} height={136} unoptimized loading="eager" draggable={false} />
            <div className="scene-copy">
              <span className="mono">{game.genre}</span>
              <h2>{game.name}</h2>
              <p>{game.description}</p>
              {game.demo && <ExternalLink href={game.demo}>Play game</ExternalLink>}
              <ExternalLink href={github + "/" + game.repo}>{game.demo ? "Source" : "View on GitHub"}</ExternalLink>
            </div>
          </article>
        ))}
      </div>
      <div className="pair chooser">
        <h2>Choose a game</h2>
        <span className="mono">Tap or swipe · {countLabel(index, games.length)}</span>
      </div>
      <div className="cartridges">
        {games.map((entry, i) => (
          <button
            key={entry.id}
            aria-pressed={i === index}
            aria-controls="game-preview"
            onClick={() => select(i)}
          >
            <span className="case">
              <Image src={"/arcade/" + entry.id + "-label.png"} width={55} height={44} alt="" unoptimized />
            </span>
            <span>{entry.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
