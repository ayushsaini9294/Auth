import api from "../Services/api";

export default function Navbar({ user, onLogout }) {

    async function handleLogout() {
        try {
            await api.post("/logout");
        } catch {
            // ignore – clear client state regardless
        }
        onLogout();
    }

    if (!user) return null;

    const initials = user.name
        ? user.name[0].toUpperCase()
        : user.email?.[0]?.toUpperCase() ?? "?";

    return (
        <nav style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "12px",
            padding: "12px 24px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            background: "rgba(0,0,0,0.3)",
        }}>
            {/* User icon + name */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{
                    width: 34, height: 34, borderRadius: "50%",
                    background: "#6c63ff",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: 700, fontSize: "0.9rem", color: "#fff",
                }}>
                    {initials}
                </div>
                <span style={{ color: "#fff", fontSize: "0.9rem" }}>
                    {user.name || user.email}
                </span>
            </div>

            {/* Logout button */}
            <button
                id="navbar-logout"
                onClick={handleLogout}
                style={{
                    padding: "6px 14px",
                    borderRadius: "6px",
                    border: "1px solid rgba(255,255,255,0.2)",
                    background: "transparent",
                    color: "#fff",
                    cursor: "pointer",
                    fontSize: "0.85rem",
                }}
            >
                Logout
            </button>
        </nav>
    );
}
