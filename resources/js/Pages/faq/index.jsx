import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, router } from '@inertiajs/react';

export default function Index({ auth, faqs }) {
    const { data, setData, post, patch, reset, processing, errors } = useForm({
        question: '',
        answer: '',
        is_active: true,
    });

    const [editId, setEditId] = React.useState(null);

    const submit = (e) => {
        e.preventDefault();
        if (editId) {
            patch(`/f_a_q_s/${editId}`, { onSuccess: () => { setEditId(null); reset(); } });
        } else {
            post('/f_a_q_s', { onSuccess: () => reset() });
        }
    };

    return (
        <AdminLayout user={auth.user} header="FAQ Management">
            <Head title="Manage FAQs" />
            
            <div className="bg-white p-6 rounded shadow-md mb-6">
                <form onSubmit={submit} className="space-y-4">
                    <input 
                        className="w-full border-gray-300 rounded shadow-sm focus:ring-blue-500"
                        placeholder="Question"
                        value={data.question}
                        onChange={e => setData('question', e.target.value)}
                    />
                    <textarea 
                        className="w-full border-gray-300 rounded shadow-sm"
                        placeholder="Answer"
                        value={data.answer}
                        onChange={e => setData('answer', e.target.value)}
                    />
                    <button 
                        type="submit"
                        style={{ backgroundColor: '#26B99A', color: 'white' }}
                        className="px-6 py-2 rounded font-bold"
                    >
                        {editId ? 'UPDATE' : 'SAVE'}
                    </button>
                </form>
            </div>

            <div className="bg-white shadow rounded-lg overflow-hidden">
                <table className="min-w-full">
                    <thead className="bg-[#2A3F54] text-white">
                        <tr>
                            <th className="p-4 text-left">FAQ Details</th>
                            <th className="p-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {faqs && faqs.map(faq => (
                            <tr key={faq.id} className="border-b hover:bg-gray-50">
                                <td className="p-4">
                                    <div className="font-bold">{faq.question}</div>
                                    <div className="text-sm text-gray-500">{faq.answer}</div>
                                </td>
                                <td className="p-4 text-right space-x-2">
                                    <button onClick={() => { setEditId(faq.id); setData(faq); }} className="text-blue-600 font-bold">Edit</button>
                                    <button onClick={() => router.delete(`/f_a_q_s/${faq.id}`)} className="text-red-600 font-bold">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}