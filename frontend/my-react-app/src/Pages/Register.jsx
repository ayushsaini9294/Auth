import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../Services/api";

export default function Register({ onLogin }) {
    const [name, setName]         = useState('');
    const [email, setEmail]       = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm]   = useState('');
    const [showPw, setShowPw]     = useState(false);
    const [error, setError]       = useState('');
    const [loading, setLoading]   = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');

        if (!name || !email || !password || !confirm) {
            setError('Please fill all the fields');
            return;
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters');
            return;
        }

        if (password !== confirm) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        try {
            // Register first
            await api.post('/register', { username: name, email, password });

            // Auto-login after registration
            const loginRes = await api.post('/login', { email, password });
            const { user } = loginRes.data;

            onLogin({
                id:    user.id,
                name:  user.username,
                email: user.email,
            });
            navigate('/home');

        } catch (err) {
            setError(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    const strength = (() => {
        if (!password) return 0;
        let s = 0;
        if (password.length >= 8)        s++;
        if (/[A-Z]/.test(password))      s++;
        if (/[0-9]/.test(password))      s++;
        if (/[^A-Za-z0-9]/.test(password)) s++;
        return s;
    })();
    const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'][strength];
    const strengthColor = ['', '#f87171', '#f59e0b', '#22c55e', '#6c63ff'][strength];

    return (
        <div className="auth-page">
            <div className="auth-card">

                {/* Brand */}
                <div className="auth-brand">
                    <div className="auth-brand-icon">🔐</div>
                    <span className="auth-brand-name">YourAuth</span>
                </div>

                <h1 className="auth-title">Create account</h1>
                <p className="auth-subtitle">Join us — it only takes a minute</p>

                {error && (
                    <div className="alert alert-error" role="alert">
                        <span>⚠</span> {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit} noValidate>

                    {/* Name */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-name">Full Name</label>
                        <div className="form-input-wrap">
                            <span className="form-input-icon">👤</span>
                            <input
                                id="reg-name"
                                className="form-input"
                                type="text"
                                placeholder="John Doe"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                autoComplete="name"
                                required
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-email">Email</label>
                        <div className="form-input-wrap">
                            <span className="form-input-icon">✉</span>
                            <input
                                id="reg-email"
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
                        <label className="form-label" htmlFor="reg-password">Password</label>
                        <div className="form-input-wrap">
                            <span className="form-input-icon">🔒</span>
                            <input
                                id="reg-password"
                                className="form-input"
                                type={showPw ? "text" : "password"}
                                placeholder="Min. 8 characters"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                autoComplete="new-password"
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

                        {/* Password strength indicator */}
                        {password && (
                            <div style={{ display:'flex', gap:4, marginTop:6, alignItems:'center' }}>
                                {[1,2,3,4].map(n => (
                                    <div key={n} style={{
                                        flex:1, height:3, borderRadius:2,
                                        background: n <= strength ? strengthColor : 'var(--surface2)',
                                        transition: 'background 0.25s'
                                    }} />
                                ))}
                                <span style={{ fontSize:'0.75rem', color: strengthColor, marginLeft:6, fontWeight:600 }}>
                                    {strengthLabel}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Confirm Password */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="reg-confirm">Confirm Password</label>
                        <div className="form-input-wrap">
                            <span className="form-input-icon">🔒</span>
                            <input
                                id="reg-confirm"
                                className="form-input"
                                type={showPw ? "text" : "password"}
                                placeholder="Repeat password"
                                value={confirm}
                                onChange={e => setConfirm(e.target.value)}
                                autoComplete="new-password"
                                required
                                style={confirm ? { borderColor: confirm === password ? 'var(--success)' : 'var(--error)' } : undefined}
                            />
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        id="register-submit"
                        type="submit"
                        className="btn-primary"
                        disabled={loading}
                    >
                        {loading
                            ? <><div className="spinner" /> Creating account…</>
                            : "Create Account"
                        }
                    </button>
                </form>

                <p className="auth-footer">
                    Already have an account?{" "}
                    <Link to="/login" className="auth-link">Sign in</Link>
                </p>
            </div>
        </div>
    );
}