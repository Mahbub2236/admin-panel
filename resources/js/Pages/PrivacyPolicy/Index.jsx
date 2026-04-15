import React, { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, router } from '@inertiajs/react';

export default function Index({ auth, policies }) {
    const [editId, setEditId] = useState(null);

    const { data, setData, post, patch, reset, processing, errors } = useForm({
        title: '',
        content: [''], // Initial one paragraph
        is_active: true,
    });

    // নতুন প্যারাগ্রাফ ইনপুট যোগ করা
    const addParagraph = () => {
        setData('content', [...data.content, '']);
    };

    // নির্দিষ্ট প্যারাগ্রাফ রিমুভ করা
    const removeParagraph = (index) => {
        const newContent = [...data.content];
        newContent.splice(index, 1);
        setData('content', newContent);
    };

    const handleContentChange = (index, value) => {
        const newContent = [...data.content];
        newContent[index] = value;
        setData('content', newContent);
    };

    const submit = (e) => {
        e.preventDefault();
        if (editId) {
            patch(route('privacy-policy.update', editId), {
                onSuccess: () => { setEditId(null); reset(); }
            });
        } else {
            post(route('privacy-policy.store'), {
                onSuccess: () => reset()
            });
        }
    };

    const handleEdit = (policy) => {
        setEditId(policy.id);
        setData({
            title: policy.title,
            content: policy.content || [''],
            is_active: policy.is_active
        });
    };

    return (
        <AdminLayout user={auth.user} header="Manage Privacy Policies">
            <Head title="Privacy Policy" />

            <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
                {/* Form Section */}
                <div className="bg-white p-6 rounded shadow-sm border-t-4 border-[#1ABB9C]">
                    <h3 className="text-lg font-bold text-[#2A3F54] mb-4 border-b pb-2">
                        {editId ? '📝 Update Policy' : '📜 Create New Policy'}
                    </h3>
                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Policy Title</label>
                            <input 
                                className="w-full border-gray-300 rounded focus:ring-[#1ABB9C] focus:border-[#1ABB9C]"
                                placeholder="e.g. Data Collection Policy"
                                value={data.title}
                                onChange={e => setData('title', e.target.value)}
                            />
                            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Policy Content (Sections)</label>
                            {data.content.map((p, index) => (
                                <div key={index} className="flex gap-2 mb-2">
                                    <textarea 
                                        className="flex-1 border-gray-300 rounded focus:ring-[#1ABB9C] focus:border-[#1ABB9C] text-sm"
                                        rows="2"
                                        placeholder={`Section ${index + 1} content...`}
                                        value={p}
                                        onChange={e => handleContentChange(index, e.target.value)}
                                    />
                                    <button 
                                        type="button"
                                        onClick={() => removeParagraph(index)}
                                        className="bg-red-50 text-red-500 px-2 rounded hover:bg-red-500 hover:text-white transition"
                                    >
                                        ✕
                                    </button>
                                </div>
                            ))}
                            <button 
                                type="button" 
                                onClick={addParagraph}
                                className="text-xs font-bold text-[#1ABB9C] hover:underline"
                            >
                                + Add Another Section
                            </button>
                        </div>

                        <div className="flex items-center space-x-2">
                            <input 
                                type="checkbox" 
                                checked={data.is_active}
                                onChange={e => setData('is_active', e.target.checked)}
                                className="rounded text-[#1ABB9C] focus:ring-[#1ABB9C]"
                            />
                            <label className="text-sm font-bold text-gray-600">Active Policy</label>
                        </div>

                        <div className="flex gap-2">
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="bg-[#1ABB9C] text-white px-6 py-2 rounded font-bold text-sm hover:bg-[#169F85]"
                            >
                                {editId ? 'UPDATE POLICY' : 'SAVE POLICY'}
                            </button>
                            {editId && (
                                <button 
                                    type="button" 
                                    onClick={() => {setEditId(null); reset();}}
                                    className="bg-gray-100 text-gray-600 px-6 py-2 rounded font-bold text-sm"
                                >
                                    CANCEL
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* List Section */}
                <div className="bg-white rounded shadow-sm overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="p-4 text-xs font-bold text-gray-500 uppercase">Title</th>
                                <th className="p-4 text-xs font-bold text-gray-500 uppercase text-center">Status</th>
                                <th className="p-4 text-xs font-bold text-gray-500 uppercase text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {policies.map(policy => (
                                <tr key={policy.id} className="hover:bg-gray-50">
                                    <td className="p-4">
                                        <div className="font-bold text-[#2A3F54]">{policy.title}</div>
                                        <div className="text-[10px] text-gray-400">Created: {new Date(policy.created_at).toLocaleDateString()}</div>
                                    </td>
                                    <td className="p-4 text-center">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${policy.is_active ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                            {policy.is_active ? 'ACTIVE' : 'INACTIVE'}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right space-x-3">
                                        <button onClick={() => handleEdit(policy)} className="text-blue-500 font-bold text-xs hover:underline">Edit</button>
                                        <button 
                                            onClick={() => confirm('Delete this policy?') && router.delete(route('privacy-policy.destroy', policy.id))} 
                                            className="text-red-500 font-bold text-xs hover:underline"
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