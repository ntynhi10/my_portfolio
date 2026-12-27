import type { DocumentLink } from "@/data/portfolio";
import { LinkArrow } from "@/components/link-arrow";

export function DocumentLinks({ documents }: { documents: DocumentLink[] }) {
  return documents.map(({ title, url, driveUrl }) => (
    <div key={url} className="hr-document-actions">
      {driveUrl && (
        <a className="hr-drive-button" href={driveUrl} target="_blank" rel="noreferrer" aria-label={`Open in Google Drive — ${title}`}>
          Open in Google Drive <LinkArrow direction="external" />
        </a>
      )}
      <a className="hr-pdf-link" href={url} target="_blank" rel="noreferrer" aria-label={`Open PDF — ${title}`}>
        Open PDF <LinkArrow direction="external" />
      </a>
    </div>
  ));
}
