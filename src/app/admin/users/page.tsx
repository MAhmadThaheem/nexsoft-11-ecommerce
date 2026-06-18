"use client";

import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { Loader2, Shield, User as UserIcon, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

interface UserData {
  _id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

export default function UsersPage() {
  const { userInfo } = useAuthStore();
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
  }, [userInfo]);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users", {
        headers: { Authorization: `Bearer ${userInfo?.token}` }
      });
      if (res.ok) {
        setUsers(await res.json());
      }
    } catch (error) {
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const updateRole = async (userId: string, newRole: string) => {
    if (userId === userInfo?._id && newRole === 'user') {
      if (!confirm("Warning: You are about to remove your own admin privileges! You will be logged out. Continue?")) {
        return;
      }
    }

    setUpdatingId(userId);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo?.token}`
        },
        body: JSON.stringify({ role: newRole })
      });

      if (res.ok) {
        toast.success("User role updated");
        if (userId === userInfo?._id && newRole === 'user') {
           useAuthStore.getState().logout();
           window.location.href = '/';
        } else {
           fetchUsers();
        }
      } else {
        const data = await res.json();
        toast.error(data.message || "Failed to update role");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDelete = async (userId: string) => {
    if (!confirm("Are you sure you want to permanently delete this user account?")) return;
    
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${userInfo?.token}` }
      });

      if (res.ok) {
        toast.success("User deleted");
        fetchUsers();
      } else {
        const data = await res.json();
        toast.error(data.message || "Failed to delete user");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="w-8 h-8 animate-spin text-orange-500" /></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Users Management</h1>
        <p className="text-sm text-gray-500 mt-1">Manage system access, user roles, and registered accounts.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-700 uppercase font-semibold text-xs border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Joined Date</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold shadow-sm">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <p className="font-bold text-gray-900 line-clamp-1">{user.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-600">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 text-gray-500">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                     <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold capitalize shadow-sm
                        ${user.role === 'admin' ? 'bg-orange-100 text-orange-700 border border-orange-200' : 'bg-gray-100 text-gray-700 border border-gray-200'}
                     `}>
                        {user.role === 'admin' ? <Shield className="w-3 h-3" /> : <UserIcon className="w-3 h-3" />}
                        {user.role}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <select
                        disabled={updatingId === user._id}
                        value={user.role}
                        onChange={(e) => updateRole(user._id, e.target.value)}
                        className="text-sm border border-gray-300 rounded-lg px-2 py-1.5 focus:ring-2 focus:ring-orange-500 outline-none disabled:opacity-50 font-medium"
                      >
                        <option value="user">Customer</option>
                        <option value="admin">Admin</option>
                      </select>
                      
                      <button
                        onClick={() => handleDelete(user._id)}
                        disabled={updatingId === user._id || (user._id === userInfo?._id)} // Prevent deleting self
                        className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg transition-colors inline-block disabled:opacity-30"
                        title={user._id === userInfo?._id ? "Cannot delete your own account" : "Delete User"}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
