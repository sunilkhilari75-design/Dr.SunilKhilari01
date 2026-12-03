import type { PatentItem, PublicationItem } from '../types/portfolio';

export function formatApaCitation(pub: PublicationItem): string {
  const doiPart = pub.doi ? ` https://doi.org/${pub.doi}` : '';
  return `Khilari, S. (${pub.year}). ${pub.title}. ${pub.venue}.${doiPart}`;
}

function escapeBibValue(value: string): string {
  return value.replace(/[{}]/g, '');
}

export function formatBibtexCitation(pub: PublicationItem): string {
  const key = `khilari${pub.year}_p${pub.id}`;
  const isChapter = pub.pubType === 'Book Chapter';
  const isConference = pub.pubType === 'Conference Publication';
  const entryType = isChapter
    ? 'incollection'
    : isConference
      ? 'inproceedings'
      : 'article';
  const venueField = isChapter || isConference ? 'booktitle' : 'journal';

  const lines = [
    `@${entryType}{${key},`,
    `  author    = {Khilari, Sunil},`,
    `  title     = {{${escapeBibValue(pub.title)}}},`,
    `  ${venueField.padEnd(9)} = {${escapeBibValue(pub.venue)}},`,
    pub.publisher ? `  publisher = {${escapeBibValue(pub.publisher)}},` : null,
    `  year      = {${pub.year}},`,
    pub.issnOrIsbn ? `  note      = {ISSN/ISBN: ${escapeBibValue(pub.issnOrIsbn)}},` : null,
    pub.doi ? `  doi       = {${escapeBibValue(pub.doi)}},` : null,
    `}`,
  ].filter(Boolean);

  return lines.join('\n');
}

/** Escapes CSV fields and guards spreadsheet formulas against leading = + - @ characters. */
function escapeCsvCell(raw: string | number | null | undefined): string {
  const str = String(raw ?? '');
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function buildPublicationsCsv(pubs: PublicationItem[]): string {
  const header = ['ID', 'Year', 'Type', 'Indexing', 'Topic', 'Title', 'Venue', 'Publisher', 'ISSN/ISBN', 'DOI', 'URL'];
  const rows = pubs.map((pub) =>
    [
      pub.id,
      pub.year,
      pub.pubType ?? 'Research Paper',
      pub.indexing ?? '',
      pub.topic,
      pub.title,
      pub.venue,
      pub.publisher ?? '',
      pub.issnOrIsbn,
      pub.doi ?? '',
      pub.primaryUrl ?? '',
    ]
      .map(escapeCsvCell)
      .join(','),
  );
  return [header.join(','), ...rows].join('\n');
}

export function buildPatentsCsv(patents: PatentItem[]): string {
  const header = ['No', 'Patent ID', 'Title', 'Field', 'Date', 'Jurisdiction', 'Status'];
  const rows = patents.map((pat) =>
    [
      pat.sn,
      pat.patentNo,
      pat.title,
      pat.field,
      pat.date,
      pat.country,
      pat.status,
    ]
      .map(escapeCsvCell)
      .join(','),
  );
  return [header.join(','), ...rows].join('\n');
}

export function triggerFileDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
