import { useState, useEffect } from "react";
import { Users, FileWarning, CheckCircle, TrendingUp, Download, Filter, FileText, ChevronRight, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import RiskChart from "../components/charts/RiskChart";
import ScoreGauge from "../components/charts/ScoreGauge";

const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-dark-surface p-6 rounded-2xl border border-dark-border hover:border-dark-border/80 transition-all hover:shadow-lg ">
        <div className="flex justify-between items-start mb-4">
            <div>
                <p className="text-dark-muted text-sm font-medium">{title}</p>
                <h3 className="text-3xl font-bold mt-1 text-white">{value}</h3>
            </div>
            <div className={`p-3 rounded-xl bg-opacity-20 ${color}`}>
                <Icon className={`w-6 h-6 text-opacity-100 ${color.replace("bg-", "text-")}`} />
            </div>
        </div>
        <div className="flex items-center gap-2">
            <span className="text-secondary text-sm font-medium flex items-center gap-1">
                Live Data
            </span>
        </div>
    </div>
);

const Dashboard = () => {
    const [summary, setSummary] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const { token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const headers = { 'Authorization': `Bearer ${token}` };

                const [summaryRes, historyRes] = await Promise.all([
                    fetch("http://127.0.0.1:8000/dashboard/summary", { headers }),
                    fetch("http://127.0.0.1:8000/resume/history", { headers })
                ]);

                if (summaryRes.ok && historyRes.ok) {
                    setSummary(await summaryRes.json());
                    setHistory(await historyRes.json());
                }
            } catch (err) {
                console.error("Dashboard fetch error:", err);
            } finally {
                setLoading(false);
            }
        };

        if (token) fetchData();
    }, [token]);

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Page Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white">Dashboard Overview</h2>
                    <p className="text-dark-muted mt-1">Real-time fraud insights and history.</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => navigate("/upload")} className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-sm font-bold transition-all shadow-lg shadow-primary/20">
                        + New Analysis
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                    title="Total Scans"
                    value={summary?.total_resumes || 0}
                    icon={Users}
                    color="bg-blue-500/20 text-blue-500"
                />
                <StatCard
                    title="High Risk"
                    value={summary?.fake_resumes || 0}
                    icon={FileWarning}
                    color="bg-red-500/20 text-red-500"
                />
                <StatCard
                    title="Genuine"
                    value={summary?.genuine_resumes || 0}
                    icon={CheckCircle}
                    color="bg-emerald-500/20 text-emerald-500"
                />
                <StatCard
                    title="Review Needed"
                    value={summary?.review_needed || 0}
                    icon={Clock}
                    color="bg-amber-500/20 text-amber-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent History Table */}
                <div className="lg:col-span-2 bg-dark-surface border border-dark-border rounded-2xl overflow-hidden shadow-xl">
                    <div className="p-6 border-b border-dark-border flex items-center justify-between">
                        <h3 className="text-lg font-bold text-white">Recent Analyses</h3>
                        <button className="text-primary text-sm font-semibold hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-dark-bg/50">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase">File Name</th>
                                    <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase">Verdict</th>
                                    <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase">Score</th>
                                    <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase">Date</th>
                                    <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-dark-border">
                                {history.map((item) => (
                                    <tr key={item.id} className="hover:bg-dark-bg/40 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                                    <FileText size={18} />
                                                </div>
                                                <span className="font-medium text-dark-text group-hover:text-white transition-colors">{item.filename}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${item.verdict === "High Risk" ? "bg-red-500/10 text-red-500" :
                                                item.verdict === "Moderate Risk" ? "bg-amber-500/10 text-amber-500" :
                                                    "bg-emerald-500/10 text-emerald-500"
                                                }`}>
                                                {item.verdict}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-dark-text font-mono">{item.fraud_score}%</td>
                                        <td className="px-6 py-4 text-dark-muted text-sm">
                                            {new Date(item.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => navigate(`/analysis/${item.id}`)}
                                                className="p-2 hover:bg-dark-border rounded-lg text-dark-muted hover:text-white transition-all"
                                            >
                                                <ChevronRight size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {history.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-12 text-center text-dark-muted">
                                            No analyses found. Start by uploading a resume!
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Risk Gauge Side Card */}
                <div className="bg-dark-surface border border-dark-border rounded-2xl p-6 shadow-xl">
                    <h3 className="text-lg font-bold text-white mb-6">Avg. Fraud Score</h3>
                    <div className="flex items-center justify-center py-4">
                        <ScoreGauge score={summary?.average_fraud_score || 0} />
                    </div>
                    <div className="mt-8 space-y-4">
                        <p className="text-sm text-dark-muted text-center italic">"Average risk level across all your processed candidates"</p>
                        <div className="pt-6 border-t border-dark-border">
                            <h4 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Quick Summary</h4>
                            <div className="space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-dark-muted">Total Verified</span>
                                    <span className="text-emerald-500 font-bold">{summary?.genuine_resumes}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-dark-muted">Total Red Flags</span>
                                    <span className="text-red-500 font-bold">{summary?.fake_resumes}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
