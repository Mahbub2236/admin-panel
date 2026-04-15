import React, { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';

export default function AdminLayout({ user, header, children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const { url } = usePage();

    const handleLogout = (e) => {
        e.preventDefault();
        router.post(route('logout'));
    };

    const menuItems = [
        { label: 'Dashboard', icon: '📊', route: 'dashboard', path: '/dashboard' },
        { label: 'Users List', icon: '👥', route: 'users.index', path: '/users' },
        { label: 'Laboratorian', icon: '🧪', route: 'laboratorians.index', path: '/laboratorians' },
        { label: 'Subscriptions', icon: '💳', route: 'subscriptions.index', path: '/subscriptions' },
        { label: 'Couriers', icon: '🔍', route: 'couriers.index', path: '/couriers' },
        { label: 'Manage FAQs', icon: '❓', route: 'faqs.index', path: '/faqs' },
        { label: 'Privacy Policy', icon: '📜', route: 'privacy.index', path: '/privacy-policy' },
        { label: 'Settings', icon: '⚙️', route: 'settings.index', path: '/settings' },
    ];

    return (
        <div className="flex min-h-screen bg-[#F7F7F7]">
            {/* Sidebar */}
            <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-[#2A3F54] text-[#ECF0F1] transition-all duration-300 flex-shrink-0 shadow-xl z-40`}>
                <div className="h-16 flex items-center justify-between px-4 bg-[#2A3F54] border-b border-gray-700">
                    <h1 className={`${!isSidebarOpen && 'hidden'} font-bold text-white tracking-widest uppercase text-xs`}>Admin Panel</h1>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-white hover:text-[#1ABB9C] focus:outline-none">
                        ☰
                    </button>
                </div>

                <nav className="mt-4 px-2 space-y-1">
                    {menuItems.map((item, index) => {
                        const isActive = url.startsWith(item.path);
                        return (
                            <Link
                                key={index}
                                href={item.path}
                                className={`flex items-center p-3 rounded transition-all duration-200 group ${
                                    isActive 
                                    ? 'bg-[#3E5367] border-r-4 border-[#1ABB9C] text-white' 
                                    : 'hover:bg-[#3E5367] text-gray-300'
                                }`}
                            >
                                <span className={`text-lg ${isActive ? 'scale-110' : 'group-hover:scale-110 transition-transform'}`}>
                                    {item.icon}
                                </span>
                                <span className={`${!isSidebarOpen && 'hidden'} ml-3 font-medium text-sm whitespace-nowrap`}>
                                    {item.label}
                                </span>
                                {isActive && isSidebarOpen && (
                                    <span className="ml-auto text-[#1ABB9C] text-xs">●</span>
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Header */}
                <header className="h-16 bg-[#EDEDED] flex items-center justify-between px-6 shadow-sm border-b relative z-30">
                    <div className="text-gray-600 font-bold uppercase text-xs tracking-widest truncate mr-4">
                        {header}
                    </div>

                    {/* Right Side User Profile */}
                    <div className="relative">
                        <button 
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="flex items-center space-x-3 focus:outline-none hover:bg-gray-200 p-2 rounded-md transition duration-200"
                        >
                            <img 
                                src={`https://ui-avatars.com/api/?name=${user.name}&background=1ABB9C&color=fff&bold=true`} 
                                alt="User Avatar" 
                                className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                            />
                            <span className="text-sm font-bold text-gray-700 hidden md:block uppercase">
                                {user.name}
                            </span>
                            <svg className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>

                        {/* Dropdown Menu */}
                        {isProfileOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setIsProfileOpen(false)}></div>
                                
                                <div className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-20 border border-gray-200 ring-1 ring-black ring-opacity-5 overflow-hidden">
                                    <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                                        <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Signed in as</p>
                                        <p className="text-sm font-bold text-gray-800 truncate mt-1">{user.email}</p>
                                    </div>

                                    <Link 
                                        href={route('profile.edit')} 
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#1ABB9C] hover:text-white transition"
                                    >
                                        👤 Profile Settings
                                    </Link>
                                    
                                    <Link 
                                        href={route('settings.index')} 
                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#1ABB9C] hover:text-white transition"
                                    >
                                        ⚙️ System Settings
                                    </Link>

                                    <hr className="my-1 border-gray-100" />
                                    
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-bold transition"
                                    >
                                        🚪 Log Out
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </header>

                {/* Main Body */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 bg-[#F7F7F7]">
                    {children}
                </main>
            </div>
        </div>
    );
}