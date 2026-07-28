import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login    from "./Pages/Login";
import Register from "./Pages/Register";
import Home     from "./Pages/Home";
import ProtectedRoute from "./components/ProtectedRoutes";
import "./App.css";

export default function App() {
    const [user, setUser] = useState(null);

    function handleLogin(userData) {
        setUser(userData);
    }

    function handleLogout() {
        setUser(null);
    }

    return (
        <BrowserRouter>
            <Routes>
                {/* Public routes */}
                <Route
                    path="/login"
                    element={user ? <Navigate to="/home" replace /> : <Login onLogin={handleLogin} />}
                />
                <Route
                    path="/register"
                    element={user ? <Navigate to="/home" replace /> : <Register onLogin={handleLogin} />}
                />

                {/* Protected routes */}
                <Route
                    path="/home"
                    element={
                        <ProtectedRoute user={user}>
                            <Home user={user} onLogout={handleLogout} />
                        </ProtectedRoute>
                    }
                />

                {/* Default redirect */}
                <Route
                    path="*"
                    element={<Navigate to={user ? "/home" : "/login"} replace />}
                />
            </Routes>
        </BrowserRouter>
    );
}
