export type EngagementModel = {
  slug: string;
  title: string;
  excerpt: string;
  intro: string;
  goodFor: string[];
  steps: { title: string; text: string }[];
};

export const engagementIntro =
  "Choose how you want to work with us. Each model suits a different kind of workload, and you can change model as your projects change.";

export const engagementModels: EngagementModel[] = [
  {
    slug: "dedicated-cad-teams",
    title: "Dedicated CAD Teams",
    excerpt: "CAD drafters who work only on your projects, follow your drawing standards and act as an extension of your own team.",
    intro: "A dedicated CAD team gives you drafters assigned to your work alone. They learn your layers, title blocks and review habits, so you spend less time explaining the basics on each new job.",
    goodFor: ["A steady flow of drafting work", "Firms with their own CAD standards", "Teams that need extra capacity without hiring"],
    steps: [
      { title: "Share your needs", text: "Tell us your disciplines, software, standards and expected workload." },
      { title: "Agree on the team", text: "We propose the team, its working hours and how you will communicate." },
      { title: "Start with a first task", text: "The team works on an agreed task so that you can check quality and fit." },
      { title: "Scale as you go", text: "Adjust the team size with us as your workload changes." },
    ],
  },
  {
    slug: "dedicated-bim-teams",
    title: "Dedicated BIM Teams",
    excerpt: "BIM modelers assigned to your projects who work to your templates, families and agreed level of development.",
    intro: "A dedicated BIM team supports your architectural, structural and MEP models over the length of a project or program. The same people stay with your models, which keeps standards and decisions consistent.",
    goodFor: ["Long projects with ongoing model updates", "Multi-discipline coordination work", "Firms with set Revit templates and a BIM execution plan"],
    steps: [
      { title: "Share your BIM requirements", text: "Send your templates, execution plan and required level of development." },
      { title: "Agree on roles", text: "We confirm modelers, review responsibilities and file sharing." },
      { title: "Model a first area", text: "The team models an agreed area so that you can review the approach." },
      { title: "Continue with regular reviews", text: "Work moves forward with scheduled check-ins and model updates." },
    ],
  },
  {
    slug: "project-based",
    title: "Project-Based Engagement",
    excerpt: "A defined scope, agreed deliverables and a schedule set before the work starts. Suited to projects with clear requirements.",
    intro: "Project-based engagement works best when you know what you need delivered. We agree on the scope, deliverables, schedule and price first, then work to that plan.",
    goodFor: ["One-off projects", "Clear inputs and a fixed list of deliverables", "Budgets that need approval before work starts"],
    steps: [
      { title: "Send your project files", text: "Share drawings, sketches, models and the list of deliverables you need." },
      { title: "Review the proposal", text: "We set out the scope, schedule and price for your approval." },
      { title: "Track the work", text: "You receive drawings or models for review at the agreed stages." },
      { title: "Receive final files", text: "We deliver the final set in the agreed formats." },
    ],
  },
  {
    slug: "hourly-based",
    title: "Hourly-Based Engagement",
    excerpt: "Pay for the drafting or modeling hours you use. Suited to revisions, small tasks and work where the scope may change.",
    intro: "Hourly engagement gives you flexible support when the scope is small or still changing. You send tasks as they come up, and we record the time spent on them.",
    goodFor: ["Redlines and revisions", "Small or irregular tasks", "Projects where the scope is still open"],
    steps: [
      { title: "Describe the task", text: "Send the files and explain what needs to change." },
      { title: "Confirm the estimate", text: "We estimate the hours before starting." },
      { title: "We do the work", text: "Our team completes the task and records the time." },
      { title: "Review and continue", text: "Check the result and send the next task when you need it." },
    ],
  },
];
