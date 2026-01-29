import { useState, useEffect } from "react";
import { useLocation, useParams } from "react-router-dom";
import { CheckCircle, AlertTriangle, FileText, Share2, Download, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ScoreGauge from "../components/charts/ScoreGauge";

const ResumeAnalysis = () => {
    const { state } = useLocation();
    const { id } = useParams();
    const { token } = useAuth();
    const [result, setResult] = useState(state?.result || null);
    const [loading, setLoading] = useState(!state?.result && !!id);

    useEffect(() => {
        const fetchDetail = async () => {
            if (!result && id) {
                setLoading(true);
                try {
                    const res = await fetch(`http://127.0.0.1:8000/resume/${id}`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    if (res.ok) {
                        setResult(await res.json());
                    }
                } catch (err) {
                    console.error("Fetch detail error:", err);
                } finally {
                    setLoading(false);
                }
            }
        };
        fetchDetail();
    }, [id, token, result]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-dark-muted space-y-4">
            <Loader2 className="animate-spin text-primary" size={48} />
            <p className="font-medium animate-pulse">Deep scanning records...</p>
        </div>
    );

    if (!result) return (
        <div className="text-center py-20">
            <h3 className="text-2xl font-bold text-white">No Analysis data found</h3>
            <p className="text-dark-muted mt-2">Please upload a resume first.</p>
        </div>
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold text-white">Analysis Report</h2>
                    <p className="text-dark-muted mt-1">Detailed breakdown of fraud risk factors.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-sm font-medium hover:bg-dark-border transition-colors">
                        <Share2 size={16} /> Share
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-primary/20">
                        <Download size={16} /> PDF Report
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Score & Key Info */}
                <div className="space-y-8">
                    {/* Score Card */}
                    <div className="bg-dark-surface border border-dark-border rounded-2xl p-6 flex flex-col items-center">
                        <h3 className="text-lg font-semibold text-white mb-4">Overall Risk Score</h3>
                        <ScoreGauge score={result.score} />
                        <div className={`mt-4 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide ${result.score > 70 ? 'bg-red-500/10 text-red-500' :
                            result.score > 40 ? 'bg-amber-500/10 text-amber-500' :
                                'bg-emerald-500/10 text-emerald-500'
                            }`}>
                            {result.verdict}
                        </div>
                    </div>

                    {/* File Info */}
                    <div className="bg-dark-surface border border-dark-border rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Candidate File</h3>
                        <div className="flex items-center gap-4 p-4 bg-dark-bg rounded-xl border border-dark-border">
                            <div className="p-3 bg-purple-500/10 text-purple-500 rounded-lg">
                                <FileText size={24} />
                            </div>
                            <div>
                                <p className="font-medium text-white">{result.filename}</p>
                                <p className="text-xs text-dark-muted">PDF • 1.2 MB</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Detailed Breakdown */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Flags / Reasons */}
                    <div className="bg-dark-surface border border-dark-border rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                            <AlertTriangle className="text-amber-500" size={20} />
                            Risk Factors Detected
                        </h3>
                        <div className="space-y-4">
                            {result.reasons.map((reason, idx) => (
                                <div key={idx} className="flex items-start gap-3 p-4 bg-red-500/5 border border-red-500/10 rounded-xl">
                                    <div className="mt-0.5 text-red-500">
                                        <AlertTriangle size={16} />
                                    </div>
                                    <p className="text-dark-text">{reason}</p>
                                </div>
                            ))}
                            {result.reasons.length === 0 && (
                                <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-emerald-500 flex items-center gap-2">
                                    <CheckCircle size={16} /> No major risk factors detected.
                                </div>
                            )}
                        </div>
                    </div>

                    {/* AI Insights Panel */}
                    {result.ai_insights && (
                        <div className="bg-dark-surface border border-dark-border rounded-2xl p-6 animate-fade-in">
                            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                                <div className="p-1 px-2 bg-primary/20 text-primary rounded text-[10px] font-black uppercase tracking-tighter">AI</div>
                                Strategic Intelligence
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <InsightCard
                                    label="Intent Analysis"
                                    value={result.ai_insights.intent_analysis}
                                    hint="Candidate trajectory"
                                />
                                <InsightCard
                                    label="Semantic Match"
                                    value={result.ai_insights.semantic_match}
                                    hint="Skill context relevance"
                                />
                                <InsightCard
                                    label="Confidence"
                                    value={`${result.ai_insights.confidence_score}%`}
                                    hint="AI model certainty"
                                />
                            </div>
                        </div>
                    )}

                    {/* Extracted Features */}
                    <div className="bg-dark-surface border border-dark-border rounded-2xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-6">Extracted Metrics</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {Object.entries(result.features).map(([key, value]) => (
                                <div key={key} className="bg-dark-bg p-4 rounded-xl border border-dark-border">
                                    <p className="text-dark-muted text-xs uppercase font-medium">{key.replace("_", " ")}</p>
                                    <p className="text-xl font-bold text-white mt-1">{value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const InsightCard = ({ label, value, hint }) => (
    <div className="p-4 bg-dark-bg/50 border border-dark-border rounded-xl">
        <p className="text-xs font-bold text-dark-muted uppercase tracking-wider">{label}</p>
        <p className="text-xl font-black text-primary mt-1">{value}</p>
        <p className="text-[10px] text-dark-muted mt-2 border-t border-dark-border/30 pt-2">{hint}</p>
    </div>
);

export default ResumeAnalysis;
