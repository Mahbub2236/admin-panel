import React, { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, router } from '@inertiajs/react';

export default function Index({ auth, couriers }) {
    const [editMode, setEditMode] = useState(null);

    const { data, setData, post, put, reset, processing, errors } = useForm({
        name: '',
        tracking_id: '',
        status: 'Pending',
    });

    const submit = (e) => {
        e.preventDefault();
        if (editMode) {
            put(route('couriers.update', editMode), {
                onSuccess: () => { setEditMode(null); reset(); }
            });
        } else {
            post(route('couriers.store'), {
                onSuccess: () => reset()
            });
        }
    };

    const handleEdit = (courier) => {
        setEditMode(courier.id);
        setData({
            name: courier.name,
            tracking_id: courier.tracking_id,
            status: courier.status
        });
    };

    return (
        <AdminLayout user={auth.user} header="Courier Management">
            <Head title="Couriers" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Form Section */}
                <div className="bg-white p-6 rounded shadow-sm border-t-4 border-[#1ABB9C]">
                    <h3 className="font-bold text-[#2A3F54] mb-4 border-b pb-2 uppercase text-xs tracking-wider">
                        {editMode ? 'Edit Courier' : 'Add New Courier'}
                    </h3>
                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="block text-[10px] font-bold text-gray-500 uppercase">Courier Name</label>
                            <input 
                                type="text"
                                className="w-full border-gray-200 rounded text-sm focus:ring-[#1ABB9C]"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                            />
                            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-gray-500 uppercase">Tracking ID</label>
                            <input 
                                type="text"
                                className="w-full border-gray-200 rounded text-sm focus:ring-[#1ABB9C]"
                                value={data.tracking_id}
                                onChange={e => setData('tracking_id', e.target.value)}
                            />
                            {errors.tracking_id && <p className="text-red-500 text-xs mt-1">{errors.tracking_id}</p>}
                        </div>
                        <div>
                            <label className="block text-[10px] font-bold text-gray-500 uppercase">Status</label>
                            <select 
                                className="w-full border-gray-200 rounded text-sm focus:ring-[#1ABB9C]"
                                value={data.status}
                                onChange={e => setData('status', e.target.value)}
                            >
                                <option value="Pending">Pending</option>
                                <option value="In Transit">In Transit</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>
                        <div className="flex gap-2">
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="bg-[#1ABB9C] text-white px-4 py-2 rounded font-bold text-xs uppercase hover:bg-[#169F85] transition"
                            >
                                {editMode ? 'Update' : 'Save Courier'}
                            </button>
                            {editMode && (
                                <button 
                                    type="button" 
                                    onClick={() => {setEditMode(null); reset();}}
                                    className="bg-gray-100 text-gray-600 px-4 py-2 rounded font-bold text-xs uppercase"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Table Section */}
                <div className="lg:col-span-2 bg-white rounded shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                <th className="p-4">Courier Details</th>
                                <th className="p-4">Tracking ID</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {couriers.map(courier => (
                                <tr key={courier.id} className="hover:bg-gray-50 transition">
                                    <td className="p-4 font-bold text-[#2A3F54]">{courier.name}</td>
                                    <td className="p-4 font-mono text-xs text-gray-500">{courier.tracking_id}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                            courier.status === 'Delivered' ? 'bg-green-100 text-green-600' : 
                                            courier.status === 'Pending' ? 'bg-yellow-100 text-yellow-600' : 'bg-blue-100 text-blue-600'
                                        }`}>
                                            {courier.status}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right space-x-2">
                                        <button onClick={() => handleEdit(courier)} className="text-[#1ABB9C] hover:underline font-bold text-xs">Edit</button>
                                        <button 
                                            onClick={() => confirm('Are you sure?') && router.delete(route('couriers.destroy', courier.id))}
                                            className="text-red-400 hover:underline font-bold text-xs"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}