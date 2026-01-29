import { useState } from "react";
import { UploadCloud, FileText, CheckCircle, AlertCircle, X, File } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const UploadResume = () => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [statusLabel, setStatusLabel] = useState("Analyzing...");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const { token } = useAuth();

    const labels = [
        "Initializing Neural Scan...",
        "Identifying Candidate Patterns...",
        "Cross-referencing Experiences...",
        "Validating Skill Density...",
        "Synthesizing Fraud Verdict..."
    ];

    const simulateProgress = () => {
        let i = 0;
        const interval = setInterval(() => {
            if (i >= labels.length) {
                clearInterval(interval);
            } else {
                setStatusLabel(labels[i]);
                i++;
            }
        }, 800);
        return interval;
    };

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected && (selected.type === "application/pdf" || selected.type.includes("word"))) {
            setFile(selected);
            setError("");
        } else {
            setFile(null);
            setError("Please upload a PDF or DOCX file.");
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const selected = e.dataTransfer.files[0];
        if (selected && (selected.type === "application/pdf" || selected.type.includes("word"))) {
            setFile(selected);
            setError("");
        } else {
            setError("Please upload a PDF or DOCX file.");
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        setError("");
        const progressInterval = simulateProgress();

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch("http://127.0.0.1:8000/resume/analyze", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${token}`
                },
                body: formData,
            });

            if (!response.ok) throw new Error("Analysis failed");

            const data = await response.json();

            setTimeout(() => {
                clearInterval(progressInterval);
                navigate("/analysis", { state: { result: { ...data, score: data.fraud_score, filename: file.name } } });
            }, 1000);

        } catch (err) {
            setError("Failed to upload/analyze resume. Please try again.");
            setUploading(false);
            clearInterval(progressInterval);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h2 className="text-3xl font-bold text-white">Upload Resume</h2>
                <p className="text-dark-muted mt-1">Upload a candidate's resume to detect fraud instantly.</p>
            </div>

            <div className="bg-dark-surface border border-dark-border rounded-2xl p-8 shadow-xl">
                <div
                    className={`border-2 border-dashed rounded-xl p-12 flex flex-col items-center justify-center text-center transition-colors ${file ? "border-primary bg-primary/5" : "border-dark-border hover:border-primary/50 hover:bg-dark-bg"
                        }`}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                >
                    <div className="p-4 bg-dark-bg rounded-full mb-4 shadow-sm">
                        <UploadCloud className="text-primary" size={32} />
                    </div>

                    {file ? (
                        <div className="flex flex-col items-center space-y-3 p-6 bg-dark-bg/80 rounded-xl border border-dark-border/50 animate-fade-in">
                            {file.type === "application/pdf" ? (
                                <div className="p-3 bg-red-500/10 rounded-lg text-red-500">
                                    <FileText size={40} />
                                </div>
                            ) : (
                                <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
                                    <File size={40} />
                                </div>
                            )}
                            <div>
                                <p className="text-lg font-bold text-white tracking-wide">{file.name}</p>
                                <p className="text-sm text-dark-muted font-mono mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB • Ready</p>
                            </div>
                            <button
                                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                                className="text-sm text-red-500 hover:text-red-400 mt-2 flex items-center gap-1 justify-center"
                            >
                                <X size={14} /> Remove file
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            <p className="text-lg font-medium text-white">Click to upload or drag and drop</p>
                            <p className="text-sm text-dark-muted">PDF or DOCX (MAX. 5MB)</p>
                            <input
                                type="file"
                                className="hidden"
                                id="fileInput"
                                onChange={handleFileChange}
                                accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            />
                            <label
                                htmlFor="fileInput"
                                className="mt-4 inline-block px-6 py-2 bg-dark-surface border border-dark-border hover:bg-dark-border rounded-lg text-sm font-medium cursor-pointer transition-colors"
                            >
                                Select File
                            </label>
                        </div>
                    )}
                </div>

                {error && (
                    <div className="mt-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircle size={16} /> {error}
                    </div>
                )}

                <div className="mt-8 flex justify-end">
                    <button
                        onClick={handleUpload}
                        disabled={!file || uploading}
                        className="px-8 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-semibold shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                    >
                        {uploading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                {statusLabel}
                            </>
                        ) : (
                            <>
                                <CheckCircle size={20} /> Analyze Resume
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 bg-dark-surface/50 border border-dark-border rounded-xl">
                    <FileText className="text-blue-500 mb-3" size={24} />
                    <h4 className="font-semibold text-white">Smart Parsing</h4>
                    <p className="text-sm text-dark-muted mt-1">Extracts skills, experience, and projects automatically.</p>
                </div>
                <div className="p-4 bg-dark-surface/50 border border-dark-border rounded-xl">
                    <AlertCircle className="text-amber-500 mb-3" size={24} />
                    <h4 className="font-semibold text-white">Fraud Scoring</h4>
                    <p className="text-sm text-dark-muted mt-1">Detects anomalies and inflated claims with AI scoring.</p>
                </div>
                <div className="p-4 bg-dark-surface/50 border border-dark-border rounded-xl">
                    <CheckCircle className="text-emerald-500 mb-3" size={24} />
                    <h4 className="font-semibold text-white">Instant Verdict</h4>
                    <p className="text-sm text-dark-muted mt-1">Get immediate "High Risk" or "Genuine" classification.</p>
                </div>
            </div>
        </div>
    );
};

export default UploadResume;
