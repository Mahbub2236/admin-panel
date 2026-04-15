import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm, usePage } from '@inertiajs/react';

export default function Edit({ auth, mustVerifyEmail, status }) {
    const user = auth.user;
    const { data, setData, patch, errors, processing, recentlySuccessful } = useForm({
        name: user.name,
        email: user.email,
    });

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'));
    };

    return (
        <AdminLayout user={user} header="User Profile">
            <Head title="Profile" />

            <div className="max-w-4xl mx-auto space-y-6">
                {/* Profile Info Card */}
                <div className="bg-white p-6 shadow sm:rounded-lg border-t-4 border-[#1ABB9C]">
                    <section>
                        <header>
                            <h2 className="text-lg font-bold text-gray-900">Profile Information</h2>
                            <p className="mt-1 text-sm text-gray-600">Update your account's profile information and email address.</p>
                        </header>

                        <form onSubmit={submit} className="mt-6 space-y-6">
                            <div>
                                <label className="block font-bold text-sm text-gray-700">Name</label>
                                <input
                                    type="text"
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#1ABB9C] focus:border-[#1ABB9C]"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    required
                                />
                                {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                            </div>

                            <div>
                                <label className="block font-bold text-sm text-gray-700">Email</label>
                                <input
                                    type="email"
                                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#1ABB9C] focus:border-[#1ABB9C]"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    required
                                />
                                {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                            </div>

                            <div className="flex items-center gap-4">
                                <button
                                    disabled={processing}
                                    className="bg-[#1ABB9C] hover:bg-[#169F85] text-white px-6 py-2 rounded font-bold transition uppercase text-xs tracking-widest"
                                >
                                    Save Changes
                                </button>

                                {recentlySuccessful && <p className="text-sm text-green-600 font-bold">Saved successfully!</p>}
                            </div>
                        </form>
                    </section>
                </div>

                {/* Password Update Card */}
                <div className="bg-white p-6 shadow sm:rounded-lg border-t-4 border-[#2A3F54]">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Update Password</h2>
                    <p className="text-sm text-gray-500 mb-6">Ensure your account is using a long, random password to stay secure.</p>
                    {/* পাসওয়ার্ড ফর্মটি এখানে অ্যাড করতে পারেন */}
                    <button className="text-[#2A3F54] font-bold text-sm underline">Change Password Settings</button>
                </div>
            </div>
        </AdminLayout>
    );
}