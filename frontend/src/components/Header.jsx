import { LogOut, Link2 } from "lucide-react";

export default function Header({ user, logout }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo">
          <Link2 size={28} />
        </div>

        <div>
          <h1>URL Preview</h1>
          <p>Generate and organize website previews effortlessly.</p>
        </div>
      </div>

      <div className="profile">
        <div className="avatar">{user?.email?.charAt(0).toUpperCase()}</div>

        <span>{user?.email}</span>

        <button onClick={logout}>
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
}
