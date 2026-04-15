import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router } from '@inertiajs/react';

export default function Index({ auth, subscriptions }) {
    
    const updateStatus = (id, status) => {
        router.patch(route('subscriptions.update', id), { status });
    };

    return (
        <AdminLayout user={auth.user} header="Subscription Management">
            <Head title="Subscriptions" />

            <div className="bg-white rounded shadow-sm overflow-hidden border-t-4 border-[#1ABB9C]">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold text-[#2A3F54] uppercase text-xs tracking-wider">All Subscriptions</h3>
                    <span className="bg-[#1ABB9C] text-white text-[10px] px-2 py-1 rounded-full uppercase">
                        Total: {subscriptions.length}
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                <th className="p-4">Customer</th>
                                <th className="p-4">Plan</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Next Billing</th>
                                <th className="p-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {subscriptions.length > 0 ? (
                                subscriptions.map((sub) => (
                                    <tr key={sub.id} className="hover:bg-gray-50 transition">
                                        <td className="p-4">
                                            <div className="font-bold text-[#2A3F54]">{sub.user?.name || 'N/A'}</div>
                                            <div className="text-[10px] text-gray-400">{sub.user?.email}</div>
                                        </td>
                                        <td className="p-4 font-medium text-gray-600">{sub.plan_name}</td>
                                        <td className="p-4 font-bold text-gray-700">${sub.price}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                                sub.status === 'active' ? 'bg-green-100 text-green-600' : 
                                                sub.status === 'canceled' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                                            }`}>
                                                {sub.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-gray-500 text-xs">
                                            {sub.ends_at ? new Date(sub.ends_at).toLocaleDateString() : 'Auto-renew'}
                                        </td>
                                        <td className="p-4 text-right space-x-2">
                                            <select 
                                                className="text-[10px] border-gray-200 rounded p-1 focus:ring-[#1ABB9C]"
                                                onChange={(e) => updateStatus(sub.id, e.target.value)}
                                                value={sub.status}
                                            >
                                                <option value="active">Activate</option>
                                                <option value="canceled">Cancel</option>
                                            </select>
                                            <button 
                                                onClick={() => confirm('Delete subscription?') && router.delete(route('subscriptions.destroy', sub.id))}
                                                className="text-red-400 hover:text-red-600 font-bold text-xs"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="p-10 text-center text-gray-400 italic">No subscriptions found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}