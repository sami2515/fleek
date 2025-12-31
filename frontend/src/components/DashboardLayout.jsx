import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    MessageSquare,
    ShoppingBag,
    Settings,
    LogOut,
    Bell,
    Search,
    Database
} from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
            }`
        }
    >
        <Icon size={20} className="transition-transform group-hover:scale-110" />
        <span className="font-medium text-sm">{label}</span>
    </NavLink>
);

const DashboardLayout = () => {
    const location = useLocation();

    const getHeaderTitle = () => {
        switch (location.pathname) {
            case '/chats': return 'Live Conversations';
            case '/orders': return 'Order Management';
            case '/settings': return 'Platform Settings';
            case '/stock': return 'Inventory & Stock';
            default: return 'Dashboard';
        }
    };

    return (
        <div className="flex h-screen bg-slate-50 font-sans">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-slate-200 flex flex-col fixed h-full z-10 transition-all duration-300">
                <div className="p-8 pb-4">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xl">
                            F
                        </div>
                        <span className="text-2xl font-bold text-slate-900 tracking-tight">Fleek<span className="text-indigo-600">.</span></span>
                    </div>

                    <div className="space-y-1">
                        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Platform</p>
                        <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
                        <SidebarItem to="/chats" icon={MessageSquare} label="Live Chats" />
                        <SidebarItem to="/orders" icon={ShoppingBag} label="Orders" />
                        <SidebarItem to="/stock" icon={Database} label="Stock" />
                    </div>

                    <div className="mt-8 space-y-1">
                        <p className="px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">System</p>
                        <SidebarItem to="/settings" icon={Settings} label="Settings" />
                    </div>
                </div>

                <div className="mt-auto p-8 border-t border-slate-100">
                    <button className="flex items-center gap-3 text-slate-500 hover:text-red-500 transition-colors w-full px-4 py-2 rounded-lg hover:bg-red-50">
                        <LogOut size={20} />
                        <span className="font-medium text-sm">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 ml-72 flex flex-col min-w-0 overflow-hidden">
                {/* Top Header */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20">
                    <h2 className="text-xl font-bold text-slate-800">{getHeaderTitle()}</h2>

                    <div className="flex items-center gap-6">
                        <div className="relative hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 rounded-full bg-slate-100/50 border-none focus:ring-2 focus:ring-indigo-100 focus:bg-white transition-all text-sm w-64 outline-none"
                            />
                        </div>
                        <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors rounded-full hover:bg-indigo-50">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border-2 border-white shadow-md cursor-pointer"></div>
                    </div>
                </header>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 relative">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
