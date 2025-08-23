import { useState, useEffect } from "react";
import axiosInstance from "./api/axios";
import { useDispatch } from "react-redux";
import { deleteUser, editUser } from "./service/slices/userSlice";
import { FiEdit, FiTrash2 } from "react-icons/fi";

export default function Users() {
  const dispatch = useDispatch();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editUserData, setEditUserData] = useState({
    _id: "",
    firstName: "",
    lastName: "",
    email: "",
    description: "",
  });

  // Fetch users from API
  const fetchUsers = async () => {
    try {
      const res = await axiosInstance.get("/users"); // replace with your API endpoint
      setUsers(res.data.users);
      setLoading(false);
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Delete user
  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/delete/${id}`);
      dispatch(deleteUser(id));
      setUsers(users.filter((u) => u._id !== id));
      setShowDeleteModal(false);
      alert("User deleted successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Error deleting user");
    }
  };

  // Update user
  const handleEditSubmit = async () => {
    try {
      const res = await axiosInstance.put(
        `/update/${editUserData._id}`,
        editUserData
      );
      dispatch(editUser(res.data.user));
      setUsers(
        users.map((u) => (u._id === res.data.user._id ? res.data.user : u))
      ); // update local state
      setShowEditModal(false);
      alert("User updated successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Error updating user");
    }
  };

  if (loading) return <p className="p-6">Loading users...</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Users</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user._id}
            className="p-4 bg-white rounded-lg shadow flex flex-col justify-between"
          >
            <div>
              <h3 className="font-semibold text-gray-800">
                {user.firstName} {user.lastName}
              </h3>
              <p className="text-gray-500 text-sm">{user.email}</p>
              <p className="text-gray-500 text-sm mt-1">{user.description}</p>
            </div>
            <div className="flex gap-2 mt-4 justify-end">
              <FiTrash2
                onClick={() => {
                  setDeleteUserId(user._id);
                  setShowDeleteModal(true);
                }}
                className="cursor-pointer text-red-500 hover:text-red-600 transition text-xl"
              />
              <FiEdit
                onClick={() => {
                  setEditUserData(user);
                  setShowEditModal(true);
                }}
                className="cursor-pointer text-blue-500 hover:text-blue-600 transition text-xl"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/20 backdrop-blur-md transition-opacity duration-300">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-lg transform scale-95 animate-scaleIn">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="mb-6">Are you sure you want to delete this user?</p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteUserId)}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/20 backdrop-blur-md transition-opacity duration-300">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-lg transform scale-95 animate-scaleIn">
            <h3 className="text-lg font-semibold mb-4">Edit User</h3>
            <div className="space-y-4">
              <input
                type="text"
                value={editUserData.firstName}
                onChange={(e) =>
                  setEditUserData({
                    ...editUserData,
                    firstName: e.target.value,
                  })
                }
                placeholder="First Name"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
              />
              <input
                type="text"
                value={editUserData.lastName}
                onChange={(e) =>
                  setEditUserData({ ...editUserData, lastName: e.target.value })
                }
                placeholder="Last Name"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
              />
              <input
                type="email"
                value={editUserData.email}
                onChange={(e) =>
                  setEditUserData({ ...editUserData, email: e.target.value })
                }
                placeholder="Email"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200"
              />
              <textarea
                value={editUserData.description}
                onChange={(e) =>
                  setEditUserData({
                    ...editUserData,
                    description: e.target.value,
                  })
                }
                placeholder="Description"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-200 resize-none"
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSubmit}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
