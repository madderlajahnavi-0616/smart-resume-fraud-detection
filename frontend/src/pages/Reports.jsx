import { useState, useEffect } from "react";
import { FileText, Download, Filter, Search, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Reports = () => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const { token } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await fetch("http://127.0.0.1:8000/resume/history", {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    setHistory(await res.json());
                }
            } catch (err) {
                console.error("History fetch error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, [token]);

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white">Analysis Reports</h2>
                    <p className="text-dark-muted mt-1">Full history of scanned resumes and results.</p>
                </div>
            </div>

            <div className="bg-dark-surface border border-dark-border rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-dark-border flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full md:w-96 pl-10">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-muted" size={18} />
                        <input
                            type="text"
                            placeholder="Search by filename..."
                            className="w-full bg-dark-bg border border-dark-border rounded-xl py-2 px-4 focus:outline-none focus:border-primary text-sm"
                        />
                    </div>
                    <div className="flex gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-sm hover:bg-dark-border transition-colors">
                            <Filter size={16} /> Filter
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-dark-bg border border-dark-border rounded-lg text-sm hover:bg-dark-border transition-colors">
                            <Download size={16} /> Export CSV
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-dark-bg/50">
                            <tr>
                                <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase">Filename</th>
                                <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase">Verdict</th>
                                <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase">Fraud Score</th>
                                <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase">Scan Date</th>
                                <th className="px-6 py-4 text-xs font-bold text-dark-muted uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-dark-border">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-dark-muted">
                                        <div className="flex justify-center mb-2">
                                            <div className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                                        </div>
                                        Loading reports...
                                    </td>
                                </tr>
                            ) : history.map((item) => (
                                <tr key={item.id} className="hover:bg-dark-bg/40 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3 font-medium text-white">
                                            <FileText size={18} className="text-primary" />
                                            {item.filename}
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
                                        {new Date(item.created_at).toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => navigate(`/analysis/${item.id}`)}
                                            className="text-primary hover:text-primary-hover text-sm font-semibold flex items-center gap-1 ml-auto"
                                        >
                                            View Details <ChevronRight size={14} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {history.length === 0 && !loading && (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-dark-muted">
                                        No analysis reports available yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Reports;
