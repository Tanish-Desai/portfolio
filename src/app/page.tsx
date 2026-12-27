import Image from "next/image";
import { SlideLink as Link } from "@/components/SlideLink";
import { ArrowRight } from "lucide-react";
import { ProjectDeck } from "@/components/ProjectDeck";
import portrait from "../../public/tanish.jpg";

export default function Home() {
  return (
    <>
      <section className="intro">
        <Image src={portrait} alt="Tanish Desai by the river" sizes="(max-width: 500px) 80px, 200px" placeholder="blur" priority />
        <div>
          <h1>Tanish Desai<span>.</span></h1>
          <p>I study computer science at VIT Chennai and research the security of AI systems. After class, I make games, tinker with my laptop and see how much I can squeeze out of an ESP32.</p>
        </div>
      </section>
      <ProjectDeck />
      <Link href="/arcade" className="portal">
        <strong>Enter the arcade <ArrowRight aria-hidden /></strong>
        <span>Games I make after hours</span>
      </Link>
      <details className="fold background">
        <summary>Education &amp; research</summary>
        <div className="background-grid">
          <div>
            <h2>VIT Chennai</h2>
            <p>B.Tech in Computer Science and Engineering, graduating in 2028.</p>
            <p>I led a team that built a stratospheric telemetry payload on an Arduino Nano. We placed in the national top 12 at the National Space Challenge.</p>
          </div>
          <div>
            <h2>Under review</h2>
            <p>Secure RAG Engineering in Production: Threats, Defenses &amp; SLA Evaluation</p>
            <p>Adaptive Quantum-Chaotic Steganography</p>
          </div>
        </div>
      </details>
    </>
  );
}
