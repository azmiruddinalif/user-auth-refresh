import { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";

import { toast } from "react-toastify";
import {
  useDeleteUserMutation,
  useGetUsersQuery,
  useUpdateUserMutation,
} from "./services/userApi";

export default function Users() {
  const { data, error, isLoading } = useGetUsersQuery();
  const [deleteUser] = useDeleteUserMutation();
  const [updateUser] = useUpdateUserMutation();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);

  const [showEditModal, setShowEditModal] = useState(false);
  const [editUserData, setEditUserData] = useState({});

  const handleDelete = async (id) => {
    try {
      await deleteUser(id).unwrap();
      toast.success("User deleted successfully");
      setShowDeleteModal(false);
    } catch (error) {
      toast.error("Failed to delete user");
    }
  };

  const handleEditSubmit = async () => {
    try {
      await updateUser({ id: editUserData._id, ...editUserData }).unwrap();
      setShowEditModal(false);
      toast.success("User updated successfully");
    } catch (error) {
      toast.error("Failed to update user");
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading users</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Users</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {data.users.map((user) => (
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
        <div className="fixed inset-0 flex items-center justify-center bg-white/20 backdrop-blur-md">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="mb-6">Are you sure you want to delete this user?</p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteUserId)}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-white/20 backdrop-blur-md">
          <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-lg">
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
                className="w-full px-4 py-2 rounded-lg border border-gray-300"
              />
              <input
                type="text"
                value={editUserData.lastName}
                onChange={(e) =>
                  setEditUserData({ ...editUserData, lastName: e.target.value })
                }
                placeholder="Last Name"
                className="w-full px-4 py-2 rounded-lg border border-gray-300"
              />
              <input
                type="email"
                value={editUserData.email}
                onChange={(e) =>
                  setEditUserData({ ...editUserData, email: e.target.value })
                }
                placeholder="Email"
                className="w-full px-4 py-2 rounded-lg border border-gray-300"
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
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 resize-none"
              />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSubmit}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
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
