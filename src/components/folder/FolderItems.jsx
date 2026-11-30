import { isValidElement } from 'react';

export const DocumentCard = ({ title, description }) => (
  <div className="folder-doc">
    {title ? <span className="folder-doc-title">{title}</span> : <span className="folder-doc-heading" />}
    {description && <span className="folder-doc-text">{description}</span>}
    <span className="folder-doc-line" style={{ width: '92%' }} />
    <span className="folder-doc-line" style={{ width: '84%' }} />
    <span className="folder-doc-line" style={{ width: '88%' }} />
    <span className="folder-doc-block" />
    <span className="folder-doc-line" style={{ width: '80%' }} />
    <span className="folder-doc-line" style={{ width: '62%' }} />
  </div>
);

export const FolderItemContent = ({ item }) => {
  if (isValidElement(item)) return item;
  if (typeof item === 'string' || typeof item === 'number') return <DocumentCard title={String(item)} />;
  if (item && typeof item === 'object') {
    if (item.image) {
      return (
        <div className="folder-photo">
          <img src={item.image} alt={item.alt ?? item.title ?? ''} draggable={false} />
        </div>
      );
    }
    if (item.content) return item.content;
    return <DocumentCard title={item.title} description={item.description} />;
  }
  return <DocumentCard />;
};
