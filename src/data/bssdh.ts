export interface BssdhYear {
  year: string;
  edition: string;
  dates: string;
  place: string;
  theme: string;
  image: string;
  topics: readonly string[];
  externalUrl?: string;
}

export { bssdhYears } from './summer-school-content';

export const lectures2026 = [
  ['Beyond the Canvas: Multimodal Interpretation of Art Masterpieces via Google Nano Banana 2','Aldis Ērglis'],
  ['Computer as Archive, Computer as Agent: Tracing the Evolution of the Digital Humanities from the 1960s to an Uncertain Future','Tessa Gengnagel'],
  ['Decoding 18th-century British Masonic Print Culture: Press Trends, Publication Networks, and Constitutional Authorship Attribution','Róbert Péter'],
  ['Structured Data Approaches to Historical Collections: Methods and Insights','Sonja Dorfbauer and Simon Mayer']
] as const;

export const workshops2026 = [
  ['Data Cleaning, Analysis, and Visualization with OpenRefine and Orange','Lars Kjær'],
  ['Network Analysis for Humanists','Giovanni Pietro Vitali'],
  ['Using LLMs in Humanities Research via API','Valdis Saulespurēns'],
  ['Data Visualization for Public-Facing Research','Anda Baklāne']
] as const;
