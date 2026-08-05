import { Link2, CalendarDays, Bookmark, Clock3 } from "lucide-react";

export default function Stats({ previews }) {
  const total = previews.length;

  return (
    <section className="stats">
      <div className="stat-card">
        <div className="stat-icon purple">
          <Link2 size={24} />
        </div>

        <div>
          <span>Total Previews</span>
          <h2>{total}</h2>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon blue">
          <CalendarDays size={24} />
        </div>

        <div>
          <span>Today</span>
          <h2>{total}</h2>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon green">
          <Bookmark size={24} />
        </div>

        <div>
          <span>Saved</span>
          <h2>{total}</h2>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon orange">
          <Clock3 size={24} />
        </div>

        <div>
          <span>Last Updated</span>
          <h2>Now</h2>
        </div>
      </div>
    </section>
  );
}
