import React from 'react';
import { Filter, Eye, MoreHorizontal, Download } from 'lucide-react';

const Orders = () => {
    // Mock Data
    const orders = [
        { id: '#ORD-7742', customer: 'Alice Cooper', date: 'Oct 24, 2024', item: 'Vintage Nike Sweatshirt', quantity: 2, amount: '£85.00', status: 'Pending', avatar: 'AC' },
        { id: '#ORD-7743', customer: 'Robert Fox', date: 'Oct 25, 2024', item: 'Carhartt Custom Jacket', quantity: 1, amount: '£120.00', status: 'Confirmed', avatar: 'RF' },
        { id: '#ORD-7744', customer: 'Jane Cooper', date: 'Oct 26, 2024', item: 'Levis 501 Lot', quantity: 20, amount: '£600.00', status: 'Shipped', avatar: 'JC' },
        { id: '#ORD-7745', customer: 'Wade Warren', date: 'Oct 26, 2024', item: 'Adidas Track Top', quantity: 1, amount: '£45.00', status: 'Pending', avatar: 'WW' },
        { id: '#ORD-7746', customer: 'Esther Howard', date: 'Oct 27, 2024', item: 'Ralph Lauren Shirt', quantity: 3, amount: '£105.00', status: 'Cancelled', avatar: 'EH' },
    ];

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Confirmed': return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
            case 'Shipped': return 'bg-blue-50 text-blue-600 border border-blue-100';
            case 'Cancelled': return 'bg-red-50 text-red-600 border border-red-100';
            default: return 'bg-amber-50 text-amber-600 border border-amber-100';
        }
    };

    return (
        <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-6">
                {[
                    { label: 'Total Revenue', value: '£12,450', trend: '+12%' },
                    { label: 'Pending Orders', value: '14', trend: '-2%' },
                    { label: 'Active Reworks', value: '8', trend: '+5%' },
                    { label: 'Avg. Order Value', value: '£86', trend: '+0.5%' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                        <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">{stat.label}</p>
                        <div className="flex items-end justify-between">
                            <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
                            <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${stat.trend.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>{stat.trend}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Toolbar */}
            <div className="flex justify-between items-center">
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                        <Filter size={16} /> Filter
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                        <Download size={16} /> Export
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400 font-semibold">
                            <th className="p-5">Order ID</th>
                            <th className="p-5">Customer</th>
                            <th className="p-5">Item Details</th>
                            <th className="p-5">Date</th>
                            <th className="p-5">Amount</th>
                            <th className="p-5">Status</th>
                            <th className="p-5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-slate-50/80 transition-colors group">
                                <td className="p-5 font-medium text-indigo-600">{order.id}</td>
                                <td className="p-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-200 to-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-600">
                                            {order.avatar}
                                        </div>
                                        <span className="text-slate-700 font-medium text-sm">{order.customer}</span>
                                    </div>
                                </td>
                                <td className="p-5 text-slate-600 text-sm">
                                    <p className="font-medium text-slate-800">{order.item}</p>
                                    <p className="text-xs text-slate-400">Qty: {order.quantity}</p>
                                </td>
                                <td className="p-5 text-slate-500 text-sm">{order.date}</td>
                                <td className="p-5 font-bold text-slate-800">{order.amount}</td>
                                <td className="p-5">
                                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-block ${getStatusStyle(order.status)}`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="p-5 text-right">
                                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><Eye size={18} /></button>
                                        <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"><MoreHorizontal size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Orders;
