/* Types shared by the SEO tools and their server part. */

export const taskStates = { todo: "To do", doing: "In progress", done: "Done" } as const;
export const priorities = { high: "High", normal: "Normal", low: "Low" } as const;
export type Task = {
  id: string;
  title: string;
  notes: string;
  path: string;
  status: keyof typeof taskStates;
  priority: keyof typeof priorities;
  assignee: string;
  due: string | null;
  created_by: string;
  created_at: string;
};

export type MetaOption = { title: string; description: string };
export type Brief = {
  intent: string;
  titles: string[];
  description: string;
  outline: { heading: string; points: string[] }[];
  faqs: string[];
  related: string[];
  links: { path: string; anchor: string }[];
};
