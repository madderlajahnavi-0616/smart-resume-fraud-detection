import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";

const Layout = () => {
    return (
        <div className="min-h-screen bg-dark-bg text-dark-text font-sans selection:bg-primary selection:text-white">
            <Sidebar />
            <Header />
            <main className="ml-64 p-8 min-h-[calc(100vh-80px)]">
                <div className="max-w-7xl mx-auto animate-fade-in">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default Layout;
