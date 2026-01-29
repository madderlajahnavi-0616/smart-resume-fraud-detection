import { User, Bell, Shield, CreditCard, Save } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Settings = () => {
    const { user } = useAuth();

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-3xl font-bold text-white">Account Settings</h2>
                <p className="text-dark-muted mt-1">Manage your profile and platform preferences.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Navigation */}
                <div className="space-y-2">
                    <SettingNavItem icon={User} label="Profile Information" active />
                    <SettingNavItem icon={Bell} label="Notifications" />
                    <SettingNavItem icon={Shield} label="Security & Privacy" />
                    <SettingNavItem icon={CreditCard} label="Billing & Subscription" />
                </div>

                {/* Form */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-dark-surface border border-dark-border rounded-2xl p-8 shadow-xl">
                        <h3 className="text-lg font-bold text-white mb-6">Profile Details</h3>

                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-dark-muted">Login ID</label>
                                    <input
                                        type="text"
                                        readOnly
                                        value={user?.login_id || ""}
                                        className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-dark-text opacity-70 cursor-not-allowed"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-dark-muted">Account Role</label>
                                    <input
                                        type="text"
                                        readOnly
                                        value={user?.role || ""}
                                        className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-dark-text opacity-70 cursor-not-allowed capitalize"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-dark-muted">Email Address</label>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full bg-dark-bg border border-dark-border rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-all"
                                />
                            </div>

                            <div className="pt-4 flex justify-end">
                                <button className="flex items-center gap-2 px-8 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl font-bold transition-all shadow-lg shadow-primary/20">
                                    <Save size={18} /> Save Changes
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-red-500/5 border border-red-500/10 rounded-2xl p-8">
                        <h3 className="text-lg font-bold text-red-500 mb-2">Danger Zone</h3>
                        <p className="text-dark-muted text-sm mb-6">Once you delete your account, there is no going back. Please be certain.</p>
                        <button className="px-6 py-2 border border-red-500 text-red-500 rounded-lg text-sm font-bold hover:bg-red-500 hover:text-white transition-all">
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SettingNavItem = ({ icon: Icon, label, active }) => (
    <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${active
            ? "bg-primary text-white shadow-lg shadow-primary/20"
            : "text-dark-muted hover:bg-dark-surface hover:text-white"
        }`}>
        <Icon size={18} />
        {label}
    </button>
);

export default Settings;
