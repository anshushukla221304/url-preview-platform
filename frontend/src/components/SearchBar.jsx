import { Globe, Sparkles } from "lucide-react";

export default function SearchBar({ url, setUrl, submitting, handleSubmit }) {
  return (
    <form className="search-section" onSubmit={handleSubmit}>
      <div className="input-box">
        <Globe size={22} />

        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
        />
      </div>

      <button disabled={submitting}>
        <Sparkles size={18} />

        {submitting ? "Generating..." : "Generate Preview"}
      </button>
    </form>
  );
}
