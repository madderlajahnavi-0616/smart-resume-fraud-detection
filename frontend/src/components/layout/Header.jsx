import { Bell, Search, User } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const Header = () => {
    const { user } = useAuth();

    return (
        <header className="h-20 bg-dark-bg/80 backdrop-blur-md border-b border-dark-border flex items-center justify-between px-8 sticky top-0 z-40 ml-64">
            <div className="flex items-center gap-4 w-96">
                <div className="relative w-full group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-muted group-focus-within:text-primary transition-colors" size={18} />
                    <input
                        type="text"
                        placeholder="Search candidates..."
                        className="w-full bg-dark-surface border border-dark-border rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-dark-text placeholder-dark-muted"
                    />
                </div>
            </div>

            <div className="flex items-center gap-6">
                <button className="relative p-2 text-dark-muted hover:text-white transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border border-dark-bg"></span>
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-dark-border">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-semibold text-white">{user?.login_id || "Admin User"}</p>
                        <p className="text-xs text-dark-muted capitalize">{user?.role || "Super Admin"}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-blue-500 p-[2px]">
                        <div className="w-full h-full rounded-full bg-dark-surface flex items-center justify-center overflow-hidden">
                            <User className="text-white" size={20} />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
