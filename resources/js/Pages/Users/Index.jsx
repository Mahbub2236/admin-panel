import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';

export default function Index({ auth, users }) {
    console.log("Full Users Data:", users);
    return (
        <AdminLayout user={auth.user} header="Users List">
            <Head title="Users List" />

            <div className="bg-white rounded shadow-sm overflow-hidden border-t-4 border-[#1ABB9C]">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold text-[#2A3F54]">External API Users</h3>
                    <span className="bg-[#1ABB9C] text-white text-[10px] px-2 py-1 rounded-full">
                        Total: {users?.length || 0}
                    </span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-bold">
                            <tr>
                                <th className="p-4 border-b">ID</th>
                                <th className="p-4 border-b">Name</th>
                                <th className="p-4 border-b">Email</th>
                                <th className="p-4 border-b">Role/Status</th>
                                <th className="p-4 border-b text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm text-gray-700 divide-y divide-gray-100">
                            {users && users.length > 0 ? (
                                users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition">
                                        <td className="p-4 font-mono text-xs text-gray-400">#{user.id}</td>
                                        <td className="p-4">
                                            <div className="flex items-center">
                                                <img 
                                                    src={`https://ui-avatars.com/api/?name=${user.name}&background=random`} 
                                                    className="w-7 h-7 rounded-full mr-3" 
                                                    alt="" 
                                                />
                                                <span className="font-bold text-[#2A3F54]">{user.name}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-gray-500">{user.email}</td>
                                        <td className="p-4">
                                            <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded uppercase">
                                                {user.role || 'User'}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right">
                                            <button className="text-[#1ABB9C] hover:text-[#169F85] font-bold text-xs mr-3">View</button>
                                            <button className="text-red-400 hover:text-red-600 font-bold text-xs">Block</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="p-10 text-center text-gray-400 italic">
                                        No users found from the API.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
}