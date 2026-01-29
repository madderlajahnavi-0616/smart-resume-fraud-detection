import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, User, Briefcase, ChevronRight } from "lucide-react";

const Register = () => {
    const [loginId, setLoginId] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("user");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await fetch("http://127.0.0.1:8000/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ login_id: loginId, password, role }),
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.detail || "Registration failed");
            }

            navigate("/login");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-dark-bg text-white font-sans">
            {/* Left Side - Image/Brand */}
            <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 bg-gradient-to-tr from-purple-900 to-primary relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20"></div>

                <h1 className="text-4xl font-bold relative z-10">Join Smart Resume<br />AI Platform</h1>
                <div className="relative z-10">
                    <p className="text-2xl font-light opacity-90 mb-4">"Start detecting resume fraud today."</p>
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
                    <h2 className="text-3xl font-bold mb-2">Create Account</h2>
                    <p className="text-dark-muted mb-8">Sign up to get started.</p>

                    {error && (
                        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleRegister} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-dark-muted">Login ID</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted" size={20} />
                                <input
                                    type="text"
                                    value={loginId}
                                    onChange={(e) => setLoginId(e.target.value)}
                                    className="w-full bg-dark-surface border border-dark-border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-dark-muted/50"
                                    placeholder="Choose a username"
                                    required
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
                                    placeholder="Create a password"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-dark-muted">Role</label>
                            <div className="relative">
                                <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-muted" size={20} />
                                <select
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    className="w-full bg-dark-surface border border-dark-border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all appearance-none text-white cursor-pointer"
                                >
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-primary hover:bg-primary-hover text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {loading ? "Creating Account..." : (
                                <>Sign Up <ChevronRight size={20} /></>
                            )}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-dark-muted">
                        Already have an account? <Link to="/login" className="text-primary hover:text-primary-hover font-semibold">Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
