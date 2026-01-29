import { Home, Upload, FileText, Settings, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
    const { pathname } = useLocation();
    const { logout, user } = useAuth();

    const links = [
        { name: "Dashboard", path: "/dashboard", icon: Home },
        { name: "Upload Resume", path: "/upload", icon: Upload },
        { name: "Reports", path: "/reports", icon: FileText },
        { name: "Settings", path: "/settings", icon: Settings },
    ];

    return (
        <aside className="w-64 bg-dark-bg border-r border-dark-border flex flex-col h-screen fixed top-0 left-0 z-50">
            <div className="p-6">
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                    Smart Resume
                </h1>
                {user && (
                    <div className="mt-6 flex items-center gap-3 p-3 bg-dark-surface rounded-xl border border-dark-border">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                            {user.login_id[0].toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-semibold text-white truncate">{user.login_id}</p>
                            <p className="text-xs text-dark-muted capitalize">{user.role}</p>
                        </div>
                    </div>
                )}
            </div>

            <nav className="flex-1 px-4 space-y-2 mt-4">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = pathname === link.path;
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                ? "bg-primary text-white shadow-lg shadow-primary/30"
                                : "text-dark-muted hover:bg-dark-surface hover:text-white"
                                }`}
                        >
                            <Icon size={20} className={isActive ? "text-white" : "group-hover:text-primary transition-colors"} />
                            <span className="font-medium">{link.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-dark-border">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 w-full px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
