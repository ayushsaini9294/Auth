import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../Services/api";

export default function Login({ onLogin }) {
    const [email, setEmail]       = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw]     = useState(false);
    const [error, setError]       = useState('');
    const [loading, setLoading]   = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        if (!email || !password) {
            setError("All fields are required");
            return;
        }
        setError('');
        setLoading(true);

        try {
            const response = await api.post("/login", { email, password });
            const { user } = response.data;

            onLogin({
                id:    user.id,
                name:  user.username,
                email: user.email,
            });
            navigate('/home');

        } catch (err) {
            setError(err.response?.data?.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">

                {/* Brand */}
                <div className="auth-brand">
                    <div className="auth-brand-icon">🔐</div>
                    <span className="auth-brand-name">YourAuth</span>
                </div>

                <h1 className="auth-title">Welcome back</h1>
                <p className="auth-subtitle">Sign in to continue to your account</p>

                {/* Error alert */}
                {error && (
                    <div className="alert alert-error" role="alert">
                        <span>⚠</span> {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit} noValidate>

                    {/* Email */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="login-email">Email</label>
                        <div className="form-input-wrap">
                            <span className="form-input-icon">✉</span>
                            <input
                                id="login-email"
                                className="form-input"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="login-password">Password</label>
                        <div className="form-input-wrap">
                            <span className="form-input-icon">🔒</span>
                            <input
                                id="login-password"
                                className="form-input"
                                type={showPw ? "text" : "password"}
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />
                            <button
                                type="button"
                                className="pw-toggle"
                                onClick={() => setShowPw(p => !p)}
                                aria-label={showPw ? "Hide password" : "Show password"}
                            >
                                {showPw ? "🙈" : "👁"}
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        id="login-submit"
                        type="submit"
                        className="btn-primary"
                        disabled={loading}
                    >
                        {loading
                            ? <><div className="spinner" /> Signing in…</>
                            : "Sign In"
                        }
                    </button>
                </form>

                <p className="auth-footer">
                    Don&apos;t have an account?{" "}
                    <Link to="/register" className="auth-link">Create one</Link>
                </p>
            </div>
        </div>
    );
}