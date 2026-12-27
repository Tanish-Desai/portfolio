import { GameShelf } from "@/components/GameShelf";
import { ExternalLink } from "@/components/PortfolioLinks";
import { experiments } from "@/lib/games";
import { github } from "@/lib/portfolio";
import "./arcade.css";

export const metadata = {
  title: "The Arcade",
  description: "Explore Exit Wound, Meteor Shawaa, Unhammered, Hot Potato Bomb, Dot Knight, Flapper and VibeType by Tanish Desai.",
};

export default function Arcade() {
  return (
    <div className="arcade">
      <div className="pair arcade-intro">
        <div>
          <h1>The Arcade</h1>
          <p>Games I make after hours.</p>
        </div>
        <div className="hearts" aria-hidden>
          {[1, 2, 3].map(n => (
            <svg key={n} viewBox="0 0 13 12" shapeRendering="crispEdges">
              <path fill="#a43668" d="M1 2h11v5h-2v2H8v2H5V9H3V7H1z" />
              <path fill="#fe7976" d="M1 1h1V0h3v1h1v1h1V1h1V0h3v1h1v1h1v3h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5V9H4V8H3V7H2V6H1V5H0V2h1z" />
              <path fill="#ffe1bb" d="M2 2h2v1H3v1H2z" />
            </svg>
          ))}
        </div>
      </div>
      <GameShelf />
      <section className="experiments">
        <h2>Small experiments</h2>
        <ul>
          {experiments.map(item => (
            <li key={item.repo}>
              <div><strong>{item.name}</strong><span>{item.note}</span></div>
              {item.demo && <ExternalLink href={item.demo} label={"Play " + item.name}>Play</ExternalLink>}
              <ExternalLink href={github + "/" + item.repo} label={"Source for " + item.name}>Source</ExternalLink>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
