import Image from "next/image";
import { projects } from "@/constants/mock";
import type { ProjectType } from "@/types";

const Project = ({ project }: { project: ProjectType }) => {
  const { imgSrc, width, height, title, description, tags, projectLink } = project;

  return (
    <article className="group relative isolate">
      <div className="relative">
        <Image
          src={imgSrc}
          alt=""
          aria-hidden
          width={width}
          height={height}
          sizes="128px"
          className="spill absolute inset-0 -z-10 h-[92%] w-full scale-x-105"
        />
        <Image
          src={imgSrc}
          alt={`Screenshot of the ${title} website`}
          width={width}
          height={height}
          quality={92}
          sizes="(min-width: 1280px) 74rem, 100vw"
          className="screen h-auto w-full rounded-lg sm:rounded-xl"
        />
      </div>
      <div className="mt-6 grid sm:mt-8 gap-x-12 gap-y-3 md:grid-cols-[1fr_1.4fr] lg:mt-10">
        <h3 className="text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">{title}</h3>
        <div>
          <p className="max-w-[58ch] text-lg">{description}</p>
          <p className="mt-2 text-muted-foreground">Built with {tags.join(", ")}</p>
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-4 inline-block font-medium after:absolute after:inset-0"
          >
            Visit {new URL(projectLink).hostname.replace("www.", "")}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
};

const Work = () => (
  <section id="work" className="wrap py-section">
    <h2 className="title">Selected work</h2>
    <p className="mt-4 max-w-[52ch] text-lg text-muted-foreground">
      Four live sites I worked on at Frisson Devhub.
    </p>
    <div className="mt-10 space-y-20 sm:mt-14 sm:space-y-32 lg:space-y-48">
      {projects.map((project) => (
        <Project key={project.title} project={project} />
      ))}
    </div>
  </section>
);

export default Work;
