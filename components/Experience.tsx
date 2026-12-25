import { degree, job } from "@/constants/mock";
import SpeedTest from "./SpeedTest";

const Role = ({ title, place, period, note }: Omit<typeof job, "points">) => (
  <div className="grid gap-x-12 gap-y-2 md:grid-cols-[1fr_1.4fr]">
    <div>
      <p>{period}</p>
      <p className="text-muted-foreground">{note}</p>
    </div>
    <div>
      <h3 className="text-3xl leading-tight tracking-[-0.02em]">{title}</h3>
      <p className="mt-1 text-lg text-muted-foreground">{place}</p>
    </div>
  </div>
);

const Experience = () => (
  <section id="experience" className="wrap py-section">
    <h2 className="title">Experience</h2>
    <div className="mt-10 sm:mt-14">
      <Role {...job} />
      <dl className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
        {job.points.map(({ title, desc }) => (
          <div key={title}>
            <dt className="text-lg font-medium text-lamp">{title}</dt>
            <dd className="mt-2 max-w-[40ch] text-muted-foreground">{desc}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-16">
        <SpeedTest />
      </div>
      <div className="mt-20">
        <Role {...degree} />
      </div>
    </div>
  </section>
);

export default Experience;
