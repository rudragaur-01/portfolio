import { skills } from "@/constants/mock";

const Skills = () => (
  <section id="skills" className="wrap py-section">
    <h2 className="title">What I work with</h2>
    <dl className="mt-10 space-y-10 sm:mt-14 sm:space-y-12">
      {skills.map(({ title, tools }) => (
        <div key={title} className="grid gap-x-12 gap-y-3 md:grid-cols-[1fr_1.4fr] md:items-baseline">
          <dt className="text-lg text-muted-foreground">{title}</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xl sm:gap-x-7 sm:text-2xl tracking-[-0.015em]">
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
