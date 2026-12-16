/** Dummy entries for service pages. Replace them with your own work in the admin panel. */

const sector = (name: string) => `/images/sectors/${name}.jpg`;

/** [title, image, location, area, sector, what was done] */
const samples: [string, string, string, string, string, string][] = [
  ["Office tower", sector("commercial-real-estate"), "Chicago, USA", "240,000 sq. ft.", "Commercial", "a multi-storey office building with retail space on the ground floor"],
  ["City hospital wing", sector("healthcare-facilities"), "London, UK", "180,000 sq. ft.", "Healthcare", "a new hospital wing with treatment rooms and dense service zones"],
  ["Residential towers", sector("residential-high-rises"), "Dubai, UAE", "420,000 sq. ft.", "Residential", "two apartment towers with shared parking and roof terraces"],
  ["Process plant", sector("industrial-plants"), "Houston, USA", "95,000 sq. ft.", "Industrial", "a process building with large equipment and pipe racks"],
  ["University campus hall", sector("educational-institutions"), "Toronto, Canada", "130,000 sq. ft.", "Education", "a lecture hall and library building on an active campus"],
  ["River bridge approach", sector("infrastructure-bridges"), "Oslo, Norway", "2.4 miles", "Infrastructure", "approach roads and supporting structures for a river crossing"],
  ["Resort hotel", sector("hospitality-hotels"), "Sydney, Australia", "210,000 sq. ft.", "Hospitality", "a resort hotel with guest rooms, a restaurant, and a pool area"],
  ["Shopping center", sector("retail-complexes"), "Berlin, Germany", "310,000 sq. ft.", "Retail", "a retail center with open atriums and many tenant spaces"],
];

/** Four entries per service. The starting point moves, so neighboring services show different ones. */
export const sampleProjects = (service: string, index: number) => ({
  title: "Project examples",
  text: "Sample entries that show how your own projects will look here.",
  items: [0, 1, 2, 3].map((n) => {
    const [title, image, location, area, type, work] = samples[(index * 3 + n) % samples.length];
    return { title: `Sample project: ${title}`, text: `${service} for ${work}.`, image, location, area, sector: type, scope: service };
  }),
});

const pictures = ["bim", "scan-to-bim", "cad", "3d-rendering", "facade-bim", "shop-drawings"].map((n) => `/images/services/${n}.webp`);
const covers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `/images/blog/dummy-${String(n).padStart(2, "0")}.webp`);

/** A different picture for each place on the page. */
export const samplePicture = (index: number) => pictures[index % pictures.length];
export const sampleCover = (index: number) => covers[index % covers.length];

/** Two more reasons, shared by all services. */
export const extraBenefits = [
  { title: "Work while you sleep", text: "Our team works across time zones, so progress is often ready when your day starts." },
  { title: "Confidential by default", text: "Project files are shared only with the people who work on them." },
];

export const serviceFaqs = (service: string, excerpt: string, deliverables: string[]) => [
  { question: `What is included in ${service}?`, answer: `${excerpt} Typical deliverables are ${deliverables.slice(0, 4).map((d) => (/^\d/.test(d) ? d : d[0].toLowerCase() + d.slice(1))).join(", ")}. The final list is agreed in the quote.` },
  { question: `What is the timeline for ${service}?`, answer: "It depends on the size of the project and the level of detail. We give you a delivery date with the quote and can split larger work into stages." },
];
