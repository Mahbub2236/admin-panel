import React, { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';

    export default function Index({ auth }) {
    const [activeTab, setActiveTab] = useState('general');
    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();
        passwordForm.put(route('user-password.update'), {
            preserveScroll: true,
            onSuccess: () => {
                alert('Password updated successfully!');
                passwordForm.reset();
            },
            onError: (errors) => {
                console.log(errors); 
            }
        });
    };
    const { data, setData, post, processing } = useForm({
        site_name: 'Massimotrava',
        site_email: 'admin@massimotrava.com',
        maintenance_mode: false,
        profile_image: null,
    });

    const tabs = [
        { id: 'general', label: 'General Settings', icon: '⚙️' },
        { id: 'profile', label: 'Profile Update', icon: '👤' },
        { id: 'security', label: 'Security & Password', icon: '🔒' },
    ];



    return (
        <AdminLayout user={auth.user} header="System Settings">
            <Head title="Settings" />

            <div className="flex flex-col md:flex-row gap-6">
                
                {/* Left Side: Tab Navigation */}
                <div className="w-full md:w-64 space-y-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-bold transition-all duration-200 ${
                                activeTab === tab.id
                                    ? 'bg-[#1ABB9C] text-white shadow-md'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            <span>{tab.icon}</span>
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                {/* Right Side: Tab Content */}
                <div className="flex-1 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    
                    {activeTab === 'general' && (
                        <div className="animate-in fade-in duration-300">
                            <h3 className="text-lg font-bold text-[#2A3F54] mb-4 border-b pb-2">Website Information</h3>
                            <form className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Site Title</label>
                                    <input 
                                        type="text" 
                                        value={data.site_name}
                                        onChange={e => setData('site_name', e.target.value)}
                                        className="w-full border-gray-200 rounded-md focus:ring-[#1ABB9C] focus:border-[#1ABB9C] text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Admin Email</label>
                                    <input 
                                        type="email" 
                                        value={data.site_email}
                                        onChange={e => setData('site_email', e.target.value)}
                                        className="w-full border-gray-200 rounded-md focus:ring-[#1ABB9C] focus:border-[#1ABB9C] text-sm"
                                    />
                                </div>
                                <div className="flex items-center space-x-3 pt-2">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input 
                                            type="checkbox" 
                                            checked={data.maintenance_mode}
                                            onChange={e => setData('maintenance_mode', e.target.checked)}
                                            className="sr-only peer" 
                                        />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1ABB9C]"></div>
                                    </label>
                                    <span className="text-sm font-bold text-gray-600">Maintenance Mode</span>
                                </div>
                                <button className="bg-[#1ABB9C] text-white px-6 py-2 rounded font-bold text-xs uppercase tracking-widest hover:bg-[#169F85] transition">
                                    Save Changes
                                </button>
                            </form>
                        </div>
                    )}

                    {activeTab === 'profile' && (
                        <div className="animate-in fade-in duration-300">
                            <h3 className="text-lg font-bold text-[#2A3F54] mb-4 border-b pb-2">Update Profile</h3>
                            <div className="flex items-center space-x-6 mb-6">
                                <div className="relative">
                                    <img 
                                        src={`https://ui-avatars.com/api/?name=${auth.user.name}&background=1ABB9C&color=fff&size=128`} 
                                        className="w-24 h-24 rounded-full border-4 border-gray-50"
                                    />
                                    <button className="absolute bottom-0 right-0 bg-white shadow-md p-1.5 rounded-full text-xs hover:text-[#1ABB9C]">📸</button>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-800">{auth.user.name}</h4>
                                    <p className="text-xs text-gray-500">{auth.user.email}</p>
                                </div>
                            </div>
                            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
                                    <input type="text" className="w-full border-gray-200 rounded-md text-sm" defaultValue={auth.user.name} />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone Number</label>
                                    <input type="text" className="w-full border-gray-200 rounded-md text-sm" placeholder="+880..." />
                                </div>
                                <div className="md:col-span-2">
                                    <button className="bg-[#2A3F54] text-white px-6 py-2 rounded font-bold text-xs uppercase tracking-widest hover:bg-[#1a2b3a] transition">
                                        Update Profile
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="animate-in fade-in duration-300">
                            <h3 className="text-lg font-bold text-red-600 mb-4 border-b pb-2">Change Password</h3>
                            <form onSubmit={updatePassword} className="max-w-md space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Current Password</label>
                                    <input 
                                        type="password" 
                                        className="w-full border-gray-200 rounded-md text-sm" 
                                        value={passwordForm.data.current_password}
                                        onChange={(e) => passwordForm.setData('current_password', e.target.value)}
                                    />
                                    {passwordForm.errors.current_password && (
                                        <p className="text-red-500 text-xs mt-1">{passwordForm.errors.current_password}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">New Password</label>
                                    <input 
                                        type="password" 
                                        className="w-full border-gray-200 rounded-md text-sm" 
                                        value={passwordForm.data.password}
                                        onChange={(e) => passwordForm.setData('password', e.target.value)}
                                    />
                                    {passwordForm.errors.password && (
                                        <p className="text-red-500 text-xs mt-1">{passwordForm.errors.password}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Confirm New Password</label>
                                    <input 
                                        type="password" 
                                        className="w-full border-gray-200 rounded-md text-sm" 
                                        value={passwordForm.data.password_confirmation}
                                        onChange={(e) => passwordForm.setData('password_confirmation', e.target.value)}
                                    />
                                    {passwordForm.errors.password_confirmation && (
                                        <p className="text-red-500 text-xs mt-1">{passwordForm.errors.password_confirmation}</p>
                                    )}
                                </div>

                                <button 
                                    type="submit"
                                    disabled={passwordForm.processing}
                                    className="bg-red-500 text-white px-6 py-2 rounded font-bold text-xs uppercase tracking-widest hover:bg-red-600 transition disabled:opacity-50"
                                >
                                    {passwordForm.processing ? 'Updating...' : 'Change Password'}
                                </button>
                            </form>
                        </div>
                    )}

                </div>
            </div>
        </AdminLayout>
    );
}