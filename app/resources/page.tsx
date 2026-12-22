/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { PageHero } from "../components/page-hero";
import { SiteShell } from "../components/site-shell";
import { projects } from "./projects";
import "./resources.css";

export const metadata: Metadata = {
  title: "Open Resources",
  description:
    "Explore our public research code, models, and datasets in quantum photonics, imaging, optical waveform design, biosensing, and motion analysis.",
};

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .297C5.37.297 0 5.67 0 12.297c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.043-1.61-4.043-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.237 1.838 1.237 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.467-1.332-5.467-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 0 1 3-.405c1.02.005 2.045.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export default function ResourcesPage() {
  return (
    <SiteShell>
      <main>
        <PageHero
          title="Open Resources"
          description="Code, models, and datasets from our research. Explore the projects, build on the methods, and find documentation in each repository."
        />
        <section className="section shell resource-list" aria-label="Research repositories">
          {projects.map((project) => (
            <article className="resource-item" key={project.name}>
              <a
                className="resource-image"
                href={project.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View the full ${project.name} figure (opens in a new tab)`}
              >
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
              </a>
              <div className="resource-copy">
                <p className="resource-name">{project.name}</p>
                <h2>{project.title}</h2>
                <p className="resource-description">{project.description}</p>
                <a
                  className="resource-github"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} on GitHub (opens in a new tab)`}
                >
                  <GitHubIcon />
                  <span>View on GitHub</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </section>
      </main>
    </SiteShell>
  );
}
