import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';
import React from 'react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler,
} from 'chart.js';

// Chart.js components 
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    Filler
);

export default function Dashboard({ auth }) {
    // 1. Line Chart Data (Network Activity)
    const lineData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Activity',
                data: [3100, 4200, 3800, 5500, 4800, 6200, 5900],
                borderColor: '#1ABB9C',
                backgroundColor: 'rgba(26, 187, 156, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 4,
            },
        ],
    };

    // 2. Doughnut Chart Data (Device Usage)
    const doughnutData = {
        labels: ['IOS', 'Android', 'Blackberry', 'Others'],
        datasets: [
            {
                data: [30, 45, 10, 15],
                backgroundColor: ['#3498DB', '#26B99A', '#9B59B6', '#BDC3C7'],
                borderWidth: 0,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
        },
    };

    return (
        <AdminLayout user={auth.user} header="Dashboard Overview">
            <Head title="Dashboard" />

            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                    { label: 'Total Users', value: '2500', change: '4%', up: true },
                    { label: 'Average Time', value: '123.50', change: '3%', up: true },
                    { label: 'Total Males', value: '2,500', change: '34%', up: true },
                    { label: 'Total Females', value: '4,567', change: '12%', up: false },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded shadow-sm border-b-2 border-transparent hover:border-[#1ABB9C] transition group cursor-default">
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{stat.label}</p>
                        <h3 className="text-3xl font-extrabold text-[#2A3F54] my-1 group-hover:text-[#1ABB9C] transition-colors">{stat.value}</h3>
                        <p className={`text-xs font-bold ${stat.up ? 'text-green-500' : 'text-red-500'}`}>
                            {stat.up ? '▲' : '▼'} {stat.change} <span className="text-gray-400 font-normal">From last Week</span>
                        </p>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Large Network Activity Graph */}
                <div className="lg:col-span-2 bg-white p-6 rounded shadow-sm">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-4">
                        <h3 className="font-bold text-[#2A3F54]">Network Activities <span className="text-gray-400 font-normal text-xs ml-2">Weekly performance</span></h3>
                        <div className="flex space-x-2">
                            <input type="date" className="text-[10px] border-gray-200 rounded p-1" />
                        </div>
                    </div>
                    <div className="h-72">
                        <Line data={lineData} options={chartOptions} />
                    </div>
                </div>

                {/* Top Campaign Performance */}
                <div className="bg-white p-6 rounded shadow-sm">
                    <h3 className="font-bold text-[#2A3F54] mb-6 uppercase text-xs tracking-widest border-b pb-4">Top Campaign Performance</h3>
                    <div className="space-y-6">
                        {['Facebook Campaign', 'Twitter Campaign', 'Conventional Media', 'Bill boards'].map((camp, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-[11px] font-bold text-gray-600 mb-2">
                                    <span>{camp}</span>
                                    <span className="text-[#1ABB9C]">{80 - (i * 15)}%</span>
                                </div>
                                <div className="w-full bg-gray-100 rounded-full h-1.5">
                                    <div 
                                        className="bg-[#1ABB9C] h-1.5 rounded-full transition-all duration-1000" 
                                        style={{ width: `${80 - (i * 15)}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Device Usage (Doughnut Chart) */}
                <div className="bg-white p-6 rounded shadow-sm">
                    <h3 className="font-bold text-[#2A3F54] mb-4 border-b border-gray-100 pb-2 text-sm">Device Usage</h3>
                    <div className="h-48 relative">
                        <Doughnut data={doughnutData} options={chartOptions} />
                        <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                            <span className="text-2xl font-bold text-[#2A3F54]">60%</span>
                            <span className="text-[10px] text-gray-400 uppercase">Mobile</span>
                        </div>
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-4">
                        {doughnutData.labels.map((label, i) => (
                            <div key={i} className="flex items-center text-[11px] font-semibold text-gray-600">
                                <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: doughnutData.datasets[0].backgroundColor[i] }}></span>
                                {label}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Settings & Profile Progress */}
                <div className="bg-white p-6 rounded shadow-sm lg:col-span-2">
                    <h3 className="font-bold text-[#2A3F54] mb-4 border-b border-gray-100 pb-2 text-sm">Quick Settings</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <ul className="space-y-4">
                            {['Settings', 'Subscription', 'Achievements', 'Auto Renewals'].map((item, i) => (
                                <li key={i} className="text-sm text-gray-600 hover:text-[#1ABB9C] cursor-pointer flex items-center transition-colors group">
                                    <span className="mr-3 text-[#1ABB9C] group-hover:translate-x-1 transition-transform">→</span> {item}
                                </li>
                            ))}
                         </ul>
                         <div className="flex flex-col justify-center">
                            <p className="text-xs font-bold text-gray-500 mb-3 text-center uppercase tracking-tighter">Profile Completion</p>
                            <div className="relative w-32 h-32 mx-auto mb-4 flex items-center justify-center rounded-full border-[10px] border-gray-100 border-t-[#1ABB9C] rotate-[45deg]">
                                <span className="text-xl font-black text-[#2A3F54] -rotate-[45deg]">80%</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2">
                                <div className="bg-[#1ABB9C] h-2 rounded-full" style={{ width: "80%" }}></div>
                            </div>
                         </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}