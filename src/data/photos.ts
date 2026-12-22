import type { Project, ProjectVisualSpec } from "@/types/project";

/**
 * Real photography for cards and covers, keyed by slug.
 * Free-to-use images from Unsplash (Unsplash License), stored locally in /public/images.
 * Kept separate from the content data so they also apply when content is loaded remotely.
 */
export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const photo = (src: string, alt: string): Photo => ({ src, alt, width: 1600, height: 1200 });

export const servicePhotos: Record<string, Photo> = {
  "web-development": photo("/images/services/web-development.jpg", "A developer writing website code on a laptop"),
  "ai-solutions": photo("/images/services/ai-solutions.jpg", "A friendly AI assistant robot holding a tablet with a chat interface"),
  "business-automation": photo("/images/services/business-automation.jpg", "A laptop and phone showing an automated booking calendar"),
  "digital-marketing": photo("/images/services/digital-marketing.jpg", "A marketer reviewing campaign analytics on a laptop"),
};

export const solutionPhotos: Record<string, Photo> = {
  "field-service-portal": photo("/images/solutions/field-service-portal.jpg", "A field service technician at work with his tools"),
  "clinic-front-desk": photo("/images/solutions/clinic-front-desk.jpg", "A clinic front-desk team member managing appointments on a computer"),
  "finance-document-review": photo("/images/solutions/finance-document-review.jpg", "A finance professional reviewing documents and figures on a laptop"),
};

export const projectPhotos: Record<string, Photo> = {
  "clinic-intake-automation": photo("/images/projects/clinic-intake-automation.jpg", "A receptionist checking in a patient on a tablet at the front desk"),
  "knowledge-base-ai-assistant": photo("/images/projects/knowledge-base-ai-assistant.jpg", "A support agent with a headset helping a customer at her computer"),
  "storefront-performance-rebuild": photo("/images/projects/storefront-performance-rebuild.jpg", "A shopper holding shopping bags and a tablet for online shopping"),
  "field-service-operations-portal": photo("/images/projects/field-service-operations-portal.jpg", "A service van fitted out as a mobile workshop"),
  "local-growth-measurement-framework": photo("/images/projects/local-growth-measurement-framework.jpg", "A local store owner using a digital tablet at the shop counter"),
  "real-estate-lead-qualification": photo("/images/projects/real-estate-lead-qualification.jpg", "A real estate agent shaking hands with a client over a house model"),
  "invoice-data-extraction": photo("/images/projects/invoice-data-extraction.jpg", "Invoices, a calculator and a laptop on an accountant's desk"),
};

/** The project's cover with its photo applied, when one exists. */
export function projectCover(project: Pick<Project, "slug" | "cover">): ProjectVisualSpec {
  const photo = projectPhotos[project.slug];
  return photo ? { ...project.cover, caption: photo.alt, image: photo } : project.cover;
}

export const articlePhotos: Record<string, Photo> = {
  "native-or-cross-platform-mobile-apps": photo("/images/insights/native-or-cross-platform-mobile-apps.jpg", "A smartphone showing a mobile app dashboard"),
  "where-ai-agents-help-small-business": photo("/images/insights/where-ai-agents-help-small-business.jpg", "A small business owner working on a laptop while on the phone"),
  "five-processes-to-automate-first": photo("/images/insights/five-processes-to-automate-first.jpg", "Hands working on a spreadsheet on a laptop"),
  "which-business-processes-to-automate": photo("/images/insights/which-business-processes-to-automate.jpg", "Two people mapping a process on a whiteboard"),
  "before-building-a-business-website": photo("/images/insights/before-building-a-business-website.jpg", "Hand-drawn wireframe sketches of website layouts"),
  "introducing-ai-into-everyday-workflows": photo("/images/insights/introducing-ai-into-everyday-workflows.jpg", "An illustration of artificial intelligence as a head made of circuits"),
  "conversion-tracking-before-ad-spend": photo("/images/insights/conversion-tracking-before-ad-spend.jpg", "A person reviewing website traffic analytics on a laptop"),
  "choosing-between-no-code-and-custom-automation": photo("/images/insights/choosing-between-no-code-and-custom-automation.jpg", "Source code open in a code editor"),
  "planning-a-custom-dashboard": photo("/images/insights/planning-a-custom-dashboard.jpg", "A monitoring dashboard with charts on a screen"),
};
