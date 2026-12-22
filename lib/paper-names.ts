// Indexes also identify saved exam attempts and paper-N links. Append new papers.
export const papers = [
  { name: "KT 2026", scheme: "SVU2025", previous: "May–Jun 2026 KT · SVU2025" },
  { name: "ESE 2025 · SVU2025", scheme: "SVU2025", previous: "Jul–Nov 2025 · SVU2025" },
  { name: "ESE 2026", scheme: "SVU2023", previous: "Jan–Apr 2026 · SVU2023" },
  { name: "ESE 2025 · SVU2023", scheme: "SVU2023", previous: "Jul–Nov 2025 · SVU2023" },
  { name: "ESE 2024", scheme: "SVU2020", previous: "May–Jun 2024 · SVU2020" },
];

export const paperNames = papers.map(paper => paper.name);

export function resolvePaperName(source: string) {
  return papers.find(paper => paper.previous === source)?.name ?? source;
}
