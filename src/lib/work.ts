import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"work">;

/** Homepage: featured, non-draft projects in `order`. */
export async function getFeaturedWork(): Promise<Project[]> {
  const all = await getCollection(
    "work",
    ({ data }) => data.featured && !data.draft,
  );
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** /work: every non-draft project in `order`. */
export async function getAllWork(): Promise<Project[]> {
  const all = await getCollection("work", ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}

// Display labels for the values stored in frontmatter.
export const typeLabel: Record<Project["data"]["type"], string> = {
  client: "Client",
  "own-product": "Own product",
  "open-source": "Open-source",
  personal: "Personal",
};

export const statusLabel: Record<Project["data"]["status"], string> = {
  completed: "Completed",
  "in-progress": "In progress",
};

export type Category = Project["data"]["categories"][number];

// Filter tabs on /work, in display order. The key is what appears in the URL (?tab=web).
export const categoryLabel: Record<Category, string> = {
  web: "Web & Desktop Apps",
  devops: "DevOps & Cloud",
  "ai-automation": "AI/ML & Automation",
  networking: "Networking",
};
