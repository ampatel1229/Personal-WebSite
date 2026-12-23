import { z } from "zod";
import { profile, about, education, opportunities } from "@/data/profile";
import { professional, leadership } from "@/data/experience";
import { projects, moreProjects } from "@/data/projects";
import { sports } from "@/data/sports";
import { skills } from "@/data/skills";

const line = z.string().trim().min(1).max(2500);
const list = z.array(line).min(1).max(80);
const git = z.url({ protocol: /^https$/, hostname: /^github\.com$/ });
const position = z.object({
  organization: line,
  title: line,
  dates: line,
  context: z.string().max(300),
  summary: line,
  details: list,
  technologies: list,
});
const group = z.object({ group: line, items: list });
export const visuals = [
  "er",
  "football",
  "racing",
  "combine",
  "soccer",
  "fraud",
  "trend",
] as const;
export const schema = z.object({
  profile: z.object({
    name: line,
    availability: line,
    roles: list,
    intro: line,
    email: z.email(),
    phone: line
      .regex(/^[+()\d .-]+$/)
      .refine((x) => x.replace(/\D/g, "").length >= 10),
    github: git,
    linkedin: z.url({
      protocol: /^https$/,
      hostname: /^(www\.)?linkedin\.com$/,
    }),
    locations: list,
    contactHeading: line,
    contactText: line,
  }),
  about: z.object({
    headline: line,
    paragraphs: list,
    statistics: z
      .array(
        z.object({
          value: z.string().regex(/^\d{1,8}$/),
          suffix: z.string().max(5),
          label: line,
        }),
      )
      .min(1),
  }),
  sports: z
    .object({
      constructorName: z.string().trim().max(100),
      driver: z.string().trim().max(100),
      racingStory: line,
      footballTeam: line,
      footballStory: line,
    })
    .default(sports),
  education: z.object({
    university: line,
    location: line,
    graduation: line,
    degree: line,
    concentration: line,
    minor: line,
    coursework: list,
    organizations: list,
    additional: line,
  }),
  professional: z.array(position).min(1),
  leadership: z.array(position).min(1),
  skills: z.object({
    technical: z.array(group).min(1),
    nontechnical: z.array(group.extend({ example: line })).min(1),
    automation: z
      .object({
        headline: line,
        tools: list,
        examples: z.array(z.object({ title: line, description: line })).min(1),
      })
      .default(skills.automation),
    languages: list,
  }),
  projects: z
    .array(
      z.object({
        name: line,
        visual: z.enum(visuals),
        categories: list,
        technologies: list,
        source: z.union([z.literal(""), git]),
        overview: line,
        problem: line,
        approach: line,
        implementation: line,
        results: line,
      }),
    )
    .min(1),
  moreProjects: z
    .array(z.object({ name: line, description: line, source: git }))
    .min(1),
  opportunities: z.object({
    headline: line,
    text: line,
    availability: list,
    interests: z.array(z.object({ area: line, description: line })).min(1),
  }),
});
export type Content = z.infer<typeof schema>;
export type Project = Content["projects"][number];
export const defaults = schema.parse({
  profile,
  about,
  sports,
  education,
  professional,
  leadership,
  skills,
  projects,
  moreProjects,
  opportunities,
});
