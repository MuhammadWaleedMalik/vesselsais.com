'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { FaUsers, FaCog, FaTrash, FaSave, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

type AdminUser = { _id: string; fullName: string; name: string; email: string; createdAt: string };

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [config, setConfig] = useState({
    contactEmail: 'contact@vesselsais.invalid',
    contactPhone: '12345678',
    address: '',
    siteName: 'vesselsais.com'
  });

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchUsers();
      fetchConfig();
    }
  }, [user]);

  const fetchUsers = async () => {
    const res = await fetch('/api/admin/users');
    if (res.ok) {
      const data = await res.json();
      setUsers(data.users);
    }
  };

  const fetchConfig = async () => {
    const res = await fetch('/api/admin/config');
    if (res.ok) {
      const data = await res.json();
      if (data.config) {
        setConfig(prev => ({ ...prev, ...data.config }));
      }
    }
  };

  const deleteUser = async (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('User deleted');
        fetchUsers();
      } else {
        toast.error('Failed to delete user');
      }
    }
  };

  const saveConfig = async () => {
    const res = await fetch('/api/admin/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config)
    });
    if (res.ok) {
      toast.success('Configuration saved');
    } else {
      toast.error('Failed to save configuration');
    }
  };

  if (loading || !user || user.role !== 'admin') {
    return <div className="flex justify-center items-center h-screen">Loading Admin Panel...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-[#124b7a] mb-8 flex items-center gap-2">
          <FaCog className="animate-spin-slow" /> Admin Dashboard
        </h1>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="w-full md:w-64 space-y-2">
            <button
              onClick={() => setActiveTab('users')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition ${activeTab === 'users' ? 'bg-[#124b7a] text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              <FaUsers /> User Management
            </button>
            <button
              onClick={() => setActiveTab('config')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold transition ${activeTab === 'config' ? 'bg-[#124b7a] text-white shadow-lg' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              <FaCog /> Website Settings
            </button>
          </div>

          {/* Main Content */}
          <div className="flex-1 bg-white rounded-xl shadow-sm p-6 overflow-hidden">
            {activeTab === 'users' ? (
              <div>
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <FaUsers className="text-[#124b7a]" /> Registered Users ({users.length})
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50 text-gray-500 text-sm uppercase">
                        <th className="p-4 border-b">User</th>
                        <th className="p-4 border-b">Email</th>
                        <th className="p-4 border-b">Joined</th>
                        <th className="p-4 border-b">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {users.map((u) => (
                        <tr key={u._id} className="hover:bg-gray-50 transition">
                          <td className="p-4">
                            <div className="font-semibold text-gray-800">{u.fullName}</div>
                            <div className="text-xs text-gray-500">@{u.name}</div>
                          </td>
                          <td className="p-4 text-gray-600">{u.email}</td>
                          <td className="p-4 text-gray-500 text-sm">
                            {new Date(u.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-4">
                            <button
                              onClick={() => deleteUser(u._id)}
                              className="text-red-500 hover:text-red-700 transition p-2 hover:bg-red-50 rounded-full"
                            >
                              <FaTrash size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {users.length === 0 && (
                        <tr>
                          <td colSpan={4} className="p-8 text-center text-gray-500">
                            No users found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="max-w-2xl">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <FaCog className="text-[#124b7a]" /> Website Configuration
                </h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
                    <input
                      type="text"
                      value={config.siteName}
                      onChange={(e) => setConfig({ ...config, siteName: e.target.value })}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#124b7a] outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                        <FaEnvelope /> Contact Email
                      </label>
                      <input
                        type="email"
                        value={config.contactEmail}
                        onChange={(e) => setConfig({ ...config, contactEmail: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#124b7a] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                        <FaPhone /> Contact Phone
                      </label>
                      <input
                        type="text"
                        value={config.contactPhone}
                        onChange={(e) => setConfig({ ...config, contactPhone: e.target.value })}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#124b7a] outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                      <FaMapMarkerAlt /> Address
                    </label>
                    <textarea
                      value={config.address}
                      onChange={(e) => setConfig({ ...config, address: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-[#124b7a] outline-none"
                    />
                  </div>
                  <button
                    onClick={saveConfig}
                    className="flex items-center gap-2 px-6 py-3 bg-[#124b7a] text-white font-bold rounded-lg hover:bg-blue-800 transition shadow-lg"
                  >
                    <FaSave /> Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
