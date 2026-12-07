import { ArrowRight, Boxes, Layers, Server } from "lucide-react";
import { site, type Project } from "@/content";

const diagramIcons = [Server, Layers, Boxes];

export function ProjectDiagram({
  diagram,
  number,
}: {
  diagram: NonNullable<Project["diagram"]>;
  number: string;
}) {
  return (
    <figure className="project-diagram">
      <figcaption>
        <span>
          {site.work.figureLabel} {number}
        </span>
        <span>{diagram.title}</span>
      </figcaption>
      <ol className="diagram-grid" role="list">
        {diagram.steps.map((step, index) => {
          const Icon = diagramIcons[index];
          return (
            <li key={step}>
              <Icon size={21} strokeWidth={1.45} aria-hidden="true" />
              <span>{step}</span>
              {index < diagram.steps.length - 1 && (
                <ArrowRight
                  className="diagram-arrow"
                  size={14}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
      <p className="diagram-note">
        <span aria-hidden="true" />
        {diagram.annotation}
      </p>
    </figure>
  );
}
