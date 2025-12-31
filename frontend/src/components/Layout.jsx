import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { MessageSquare, ShoppingBag, LayoutDashboard, Database } from 'lucide-react';

const Sidebar = () => (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-4 flex flex-col">
        <h1 className="text-2xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Fleek Admin
        </h1>
        <nav className="flex-1 space-y-2">
            <NavLink
                to="/"
                className={({ isActive }) => `flex items-center p-3 rounded-lg hover:bg-gray-800 transition-colors ${isActive ? 'bg-gray-800 border-l-4 border-purple-500' : ''}`}
            >
                <LayoutDashboard className="w-5 h-5 mr-3" /> Dashboard
            </NavLink>
            <NavLink
                to="/chats"
                className={({ isActive }) => `flex items-center p-3 rounded-lg hover:bg-gray-800 transition-colors ${isActive ? 'bg-gray-800 border-l-4 border-purple-500' : ''}`}
            >
                <MessageSquare className="w-5 h-5 mr-3" /> Live Chats
            </NavLink>
            <NavLink
                to="/orders"
                className={({ isActive }) => `flex items-center p-3 rounded-lg hover:bg-gray-800 transition-colors ${isActive ? 'bg-gray-800 border-l-4 border-purple-500' : ''}`}
            >
                <ShoppingBag className="w-5 h-5 mr-3" /> Orders
            </NavLink>
            <NavLink
                to="/stock"
                className={({ isActive }) => `flex items-center p-3 rounded-lg hover:bg-gray-800 transition-colors ${isActive ? 'bg-gray-800 border-l-4 border-purple-500' : ''}`}
            >
                <Database className="w-5 h-5 mr-3" /> Stock
            </NavLink>
        </nav>
    </div>
);

const Layout = () => {
    return (
        <div className="flex bg-gray-100 min-h-screen font-sans">
            <Sidebar />
            <div className="flex-1 p-8 overflow-y-auto">
                <Outlet />
            </div>
        </div>
    );
};

export default Layout;
