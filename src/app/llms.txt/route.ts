import { getHomePage } from "@/lib/sanity/fetch";

// Built at build time and refreshed by the Sanity webhook, since the fetch
// in getHomePage is tagged "sanity".
export const dynamic = "force-static";

// Vercel sets this to the production domain. Links fall back to localhost
// for local builds.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export async function GET() {
  const { settings, experiences, projects } = await getHomePage();
  const { hero, skills, links } = settings;

  const contactLinks = [
    links.github && `- [GitHub](${links.github})`,
    links.linkedin && `- [LinkedIn](${links.linkedin})`,
    links.email && `- [Email](mailto:${links.email})`,
  ].filter(Boolean);

  const lines = [
    `# ${hero.name}`,
    "",
    `> ${hero.title}. ${hero.description}`,
    "",
    `Skills: ${skills.join(", ")}.`,
    "",
    "## Links",
    "",
    `- [Portfolio](${siteUrl}/): Experience, projects and client reviews`,
    `- [Resume (PDF)](${siteUrl}/Sherif_Essam_Resume.pdf)`,
    ...contactLinks,
    "",
    "## Experience",
    "",
    ...experiences.map(
      (exp) =>
        `- ${exp.title} at ${exp.companyUrl ? `[${exp.company}](${exp.companyUrl})` : exp.company} (${exp.startDate} – ${exp.endDate})`,
    ),
    "",
    "## Projects",
    "",
    ...projects.map((project) => {
      const name = project.liveUrl
        ? `[${project.title}](${project.liveUrl})`
        : project.title;
      return `- ${name}: ${project.description} Built with ${project.skills.join(", ")}.`;
    }),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
