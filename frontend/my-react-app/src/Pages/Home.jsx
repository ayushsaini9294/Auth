import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../Services/api";

export default function Home({ user, onLogout }) {
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        api.get("/me")
            .then(res => setProfile(res.data.user))
            .catch(() => {});
    }, []);

    const displayUser = profile
        ? { name: profile.username, email: profile.email }
        : { name: user?.name, email: user?.email };

    return (
        <>
            <Navbar user={displayUser} onLogout={onLogout} />

            <main style={{ padding: "32px" }}>
                {/* Your page content goes here */}
                <h1>Welcome, {displayUser.name || "there"}!</h1>
            </main>
        </>
    );
}