import { useNavigate } from "react-router-dom";
import { ShieldCheck, FileSearch, Lock, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Home() {
    const navigate = useNavigate();
    const { token } = useAuth();

    return (
        <div className="min-h-screen bg-dark-bg text-white font-sans selection:bg-primary selection:text-white overflow-hidden relative">

            {/* Background Gradients */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px]" />

            {/* Navbar overlay */}
            <nav className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10 max-w-7xl mx-auto left-0 right-0">
                <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                    Smart Resume
                </div>
                <div className="flex gap-4">
                    {token ? (
                        <button
                            onClick={() => navigate("/dashboard")}
                            className="px-5 py-2 text-sm font-medium bg-primary text-white rounded-full hover:bg-primary-hover transition-colors flex items-center gap-2"
                        >
                            <LayoutDashboard size={16} /> Dashboard
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={() => navigate("/login")}
                                className="px-5 py-2 text-sm font-medium text-dark-text hover:text-white transition-colors"
                            >
                                Log In
                            </button>
                            <button
                                onClick={() => navigate("/register")}
                                className="px-5 py-2 text-sm font-medium bg-white text-dark-bg rounded-full hover:bg-gray-200 transition-colors"
                            >
                                Get Started
                            </button>
                        </>
                    )}
                </div>
            </nav>

            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 text-center">
                <div className="max-w-4xl space-y-8 animate-fade-in">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-surface border border-dark-border text-xs font-medium text-secondary mb-4">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                        </span>
                        AI-Powered Fraud Detection v1.0
                    </div>

                    <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-tight">
                        Verify Candidates <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-secondary">
                            With Confidence
                        </span>
                    </h1>

                    <p className="text-xl text-dark-muted max-w-2xl mx-auto leading-relaxed">
                        Stop hiring fraud in its tracks. Our advanced AI scans resumes for inconsistencies, buzzword stuffing, and fake experience.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
                        {token ? (
                            <button
                                onClick={() => navigate("/upload")}
                                className="px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-xl shadow-primary/25 flex items-center justify-center gap-2"
                            >
                                <ShieldCheck size={20} /> Analyze New Resume
                            </button>
                        ) : (
                            <button
                                onClick={() => navigate("/register")}
                                className="px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-xl text-lg font-semibold transition-all transform hover:scale-105 shadow-xl shadow-primary/25 flex items-center justify-center gap-2"
                            >
                                <ShieldCheck size={20} /> Start Free Trial
                            </button>
                        )}
                        <button
                            onClick={() => navigate(token ? "/dashboard" : "/login")}
                            className="px-8 py-4 bg-dark-surface border border-dark-border hover:bg-dark-border rounded-xl text-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                        >
                            <FileSearch size={20} /> {token ? "View Dashboard" : "View Demo"}
                        </button>
                    </div>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-6xl w-full text-left">
                    <FeatureCard
                        icon={FileSearch}
                        title="Deep Analysis"
                        desc="Scans every line for skill mismatches and timeline gaps."
                    />
                    <FeatureCard
                        icon={ShieldCheck}
                        title="Fraud Scoring"
                        desc="Instant 0-100 trust score for every candidate profile."
                    />
                    <FeatureCard
                        icon={Lock}
                        title="Secure & Private"
                        desc="Enterprise-grade encryption for all your sensitive hiring data."
                    />
                </div>
            </div>

            <div className="absolute bottom-8 w-full text-center text-dark-muted text-sm">
                &copy; 2026 Smart Resume AI. Built for the modern enterprise.
            </div>
        </div>
    );
}

function FeatureCard({ icon: Icon, title, desc }) {
    return (
        <div className="p-6 bg-dark-surface/50 border border-dark-border/50 rounded-2xl hover:bg-dark-surface transition-colors cursor-default">
            <div className="w-12 h-12 bg-dark-bg rounded-xl flex items-center justify-center border border-dark-border mb-4 text-primary">
                <Icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
            <p className="text-dark-muted leading-relaxed">{desc}</p>
        </div>
    )
}

export default Home;
