import React from "react";

export default function PreviewCard({ preview }) {
  const hostname = (() => {
    try {
      return new URL(preview.url).hostname.replace("www.", "");
    } catch {
      return preview.url;
    }
  })();

  const title =
    preview.title && preview.title !== preview.url ? preview.title : hostname;

  return (
    <a
      className="preview-card"
      href={preview.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <div className="preview-image-wrapper">
        {preview.image ? (
          <img className="preview-image" src={preview.image} alt={title} />
        ) : (
          <div className="preview-image preview-image-placeholder">🌐</div>
        )}
      </div>

      <div className="preview-body">
        <h3>{title}</h3>

        <p>{preview.description || "No description available."}</p>

        <span className="preview-url">🔗 {hostname}</span>
      </div>
    </a>
  );
}
