import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Lock, Mail, ChevronRight } from "lucide-react";

const Login = () => {
    const [loginId, setLoginId] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await fetch("http://127.0.0.1:8000/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ login_id: loginId, password }),
            });

            if (!response.ok) throw new Error("Invalid credentials");

            const data = await response.json();
            // Assuming backend returns { access_token, role, login_id }
            login(data.access_token, { login_id: data.login_id, role: data.role || "user" });
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-dark-bg text-white font-sans">
            {/* Left Side - Image/Brand */}
            <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 bg-gradient-to-br from-primary to-purple-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20"></div>

                <h1 className="text-4xl font-bold relative z-10">Smart Resume<br />Fraud Detection</h1>
                <div className="relative z-10">
                    <p className="text-2xl font-light opacity-90 mb-4">"Verify candidates with AI precision."</p>
                    <div className="flex gap-2">
                        <div className="h-2 w-12 bg-white rounded-full opacity-50"></div>
                        <div className="h-2 w-2 bg-white rounded-full opacity-30"></div>
                        <div className="h-2 w-2 bg-white rounded-full opacity-30"></div>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
                    <h2 className="text-3xl font-bold mb-2">Welcome Back!</h2>
                    <p className="text-dark-muted mb-8">Please enter your details to sign in.</p>

                    {error && (
                        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-dark-muted">Login ID</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted" size={20} />
                                <input
                                    type="text"
                                    value={loginId}
                                    onChange={(e) => setLoginId(e.target.value)}
                                    className="w-full bg-dark-surface border border-dark-border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-dark-muted/50"
                                    placeholder="Enter your ID"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-dark-muted">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted" size={20} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-dark-surface border border-dark-border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-dark-muted/50"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-dark-border bg-dark-surface text-primary focus:ring-primary" />
                                <span className="text-dark-muted">Remember me</span>
                            </label>
                            <Link to="#" className="text-primary hover:text-primary-hover">Forgot Password?</Link>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? "Signing in..." : (
                                <>Sign In <ChevronRight size={20} /></>
                            )}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-dark-muted">
                        Don't have an account? <Link to="/register" className="text-primary hover:text-primary-hover font-semibold">Register now</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
