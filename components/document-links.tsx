import { Fragment } from "react";
import type { DocumentLink } from "@/data/portfolio";
import { LinkArrow } from "@/components/link-arrow";

export function DocumentLinks({ documents, links }: { documents: DocumentLink[]; links?: DocumentLink[] }) {
  return (
    <div className="hr-document-actions">
      {documents.map(({ title, url, driveUrl }) => (
        <Fragment key={url}>
          {driveUrl && (
            <a className="hr-drive-button" href={driveUrl} target="_blank" rel="noreferrer" aria-label={`Open in Google Drive — ${title}`}>
              Open in Google Drive <LinkArrow direction="external" />
            </a>
          )}
          <a className="hr-pdf-link" href={url} target="_blank" rel="noreferrer" aria-label={`Open PDF — ${title}`}>
            Open PDF <LinkArrow direction="external" />
          </a>
        </Fragment>
      ))}
      {links?.map(({ title, url }) => (
        <a key={url} className="hr-pdf-link" href={url} target="_blank" rel="noreferrer">
          {title} <LinkArrow direction="external" />
        </a>
      ))}
    </div>
  );
}
