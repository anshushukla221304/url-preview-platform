import React, { useEffect, useState } from "react";
import { createPreview, listPreviews } from "../api";
import { useAuth } from "../AuthContext.jsx";
import Stats from "./Stats";
import Header from "./Header";
import SearchBar from "./SearchBar";
import PreviewCard from "./PreviewCard";

export default function Dashboard() {
  const [url, setUrl] = useState("");
  const [previews, setPreviews] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const { user, logout } = useAuth();

  useEffect(() => {
    loadPreviews();
  }, []);

  async function loadPreviews() {
    setLoading(true);

    try {
      const data = await listPreviews();
      setPreviews(data);
    } catch {
      setError("Could not load saved previews");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!url.trim()) return;

    setError("");
    setSubmitting(true);

    try {
      const preview = await createPreview(url.trim());

      setPreviews((prev) => [preview, ...prev]);

      setUrl("");
    } catch (err) {
      setError(err.response?.data?.detail || "Could not fetch preview.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="dashboard">
      <Header user={user} logout={logout} />

      <SearchBar
        url={url}
        setUrl={setUrl}
        submitting={submitting}
        handleSubmit={handleSubmit}
      />

      <Stats previews={previews} />

      {error && <div className="error">{error}</div>}

      <div className="section-title">
        <h2>Your Previews</h2>
        <span>{previews.length} Saved</span>
      </div>

      <section className="preview-grid">
        {loading ? (
          <p className="loading">Loading previews...</p>
        ) : previews.length === 0 ? (
          <div className="empty-state">
            <h2>No previews yet</h2>
            <p>Paste a URL above to create your first preview.</p>
          </div>
        ) : (
          previews.map((preview) => (
            <PreviewCard key={preview.id} preview={preview} />
          ))
        )}
      </section>
    </div>
  );
}
