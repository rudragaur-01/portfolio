import Image from "next/image";
import { EMAIL } from "@/constants/site";
// Imported so its URL changes with the file; a "/rudra-gaur.png" path would keep serving cached copies.
import portrait from "@/public/rudra-gaur.png";

const Hero = () => (
  <section className="wrap relative isolate grid items-center sm:grid-cols-[1.1fr_1fr] lg:min-h-[min(calc(100svh-4rem),50rem)]">
    <div className="relative mx-auto mb-3 w-full max-w-[min(26rem,38svh)] sm:order-last sm:-mr-[14%] sm:mb-0 sm:-ml-[14%] sm:w-auto sm:max-w-none lg:self-end short:max-w-[95svh]">
      <div aria-hidden className="lamp-glow lamp-on absolute -top-[8%] -left-[22%] -z-10 aspect-square w-[115%]" />
      <Image
        src={portrait}
        alt="Rudra Gaur, wearing glasses and a black hoodie"
        preload
        quality={92}
        sizes="(min-width: 1280px) 46rem, (min-width: 640px) 60vw, 26rem"
        className="portrait portrait-on h-auto w-full"
      />
    </div>

    <div className="relative z-10 pb-8 sm:py-12 short:py-6">
      <h1 className="text-[clamp(2.125rem,10.4vw,3rem)] sm:text-[clamp(2.125rem,5.2vw,4.5rem)] leading-[1.04] font-normal tracking-[-0.04em] text-balance">
        Hi, I&apos;m Rudra. I build web apps and make them fast.
      </h1>
      <p className="mt-5 max-w-[46ch] text-lg leading-relaxed lg:mt-7 lg:text-xl short:mt-4 short:text-base text-muted-foreground">
        Full stack developer in Noida, India, working with React, Next.js and
        Node.js. Open to full-time roles and freelance projects.
      </p>
      <div className="mt-7 flex lg:mt-9 short:mt-5 flex-wrap items-center gap-x-8 gap-y-4 font-medium">
        <a href="#work" className="rounded-full bg-foreground px-7 py-3.5 text-background transition-colors hover:bg-lamp">
          See my work
        </a>
        <a href={`mailto:${EMAIL}`} className="link py-3">
          Email me
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
