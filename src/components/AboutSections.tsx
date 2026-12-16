import Image from "next/image";
import { aboutPage } from "@/content/site";
import { Copy } from "./Copy";
import type { IconName } from "./Icon";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { Section, SectionHeading } from "./Section";

/** Story text beside a framed photo. Rendered inside the About page header. */
export function StoryBlock() {
  const { story, storyImage } = aboutPage;
  return (
    <div className="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
      <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty lg:col-span-5">
        <Copy>{story}</Copy>
      </p>
      <div className="rounded-xl border border-dark-outline bg-dark-surface-container p-gutter-sm lg:col-span-7 lg:p-gutter-md">
        <div className="aspect-[16/10] overflow-hidden rounded-lg">
          <Image
            src={storyImage.src}
            alt={storyImage.alt}
            width={1200}
            height={900}
            priority
            sizes="(min-width: 1280px) 640px, (min-width: 1024px) 55vw, 100vw"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

const valueIcons: IconName[] = ["check", "chat", "frame"];
const valueDots = ["bg-cyan", "bg-brand", "bg-yellow"];

/** Mission statement and the three values. */
export function MissionValues() {
  const { mission, values } = aboutPage;
  return (
    <Section tone="paper">
      <SectionHeading tone="paper" title={mission.heading} accent={mission.accent}>
        {mission.body}
      </SectionHeading>
      <ul className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-3">
        {values.map((value, i) => (
          <Reveal
            as="li"
            key={value.title}
            delay={i * 0.08}
            className="flex flex-col justify-between gap-gutter-xl rounded-lg border border-light-outline bg-paper-white p-gutter-lg sm:p-gutter-xl"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-12 items-center justify-center rounded-full border border-light-outline bg-light-surface-container">
                <Icon name={valueIcons[i % valueIcons.length]} size={24} />
              </span>
              <span className={`size-2.5 rounded-full ${valueDots[i % valueDots.length]}`} aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h3 className="font-headline text-headline-md">{value.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{value.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/** Milestones timeline. Renders nothing until `aboutPage.milestones` has real entries. */
export function Milestones() {
  const { milestones, milestonesHeading } = aboutPage;
  if (milestones.length === 0) return null;
  return (
    <Section tone="ink" className="border-y border-dark-outline">
      <SectionHeading tone="ink" title={milestonesHeading.title} accent={milestonesHeading.accent} />
      <ol className="flex flex-col gap-gutter-md">
        {milestones.map((milestone, i) => (
          <Reveal
            as="li"
            key={`${milestone.year}-${milestone.title}`}
            className="grid grid-cols-1 items-center gap-gutter-md rounded-lg border border-dark-outline bg-dark-surface-container p-gutter-lg md:grid-cols-12 md:p-gutter-xl"
          >
            <p className="flex items-center gap-gutter-sm md:col-span-3">
              <span className="font-display text-display-md-mobile tabular-nums lg:text-display-md">
                {milestone.year}
              </span>
              <span className={`size-2.5 rounded-full ${valueDots[i % valueDots.length]}`} aria-hidden="true" />
            </p>
            <div className="md:col-span-9">
              <h3 className="mb-gutter-xs font-headline text-title-md">{milestone.title}</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">{milestone.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

/** Team grid (up to 4). Renders nothing until `aboutPage.team` has real people. */
export function Team() {
  const { team, teamHeading } = aboutPage;
  if (team.length === 0) return null;
  return (
    <Section tone="paper">
      <SectionHeading tone="paper" title={teamHeading.title} accent={teamHeading.accent} />
      <ul className="grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-4">
        {team.slice(0, 4).map((person, i) => (
          <Reveal
            as="li"
            key={person.name}
            delay={i * 0.08}
            className="flex flex-col gap-gutter-md rounded-lg border border-light-outline bg-paper-white p-gutter-sm"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-light-surface-container">
              <Image
                src={person.photo}
                alt={`Portrait of ${person.name}`}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs px-gutter-xs pb-gutter-xs">
              <h3 className="font-headline text-title-md">{person.name}</h3>
              <p className="font-label text-label-sm text-light-primary">{person.role}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
