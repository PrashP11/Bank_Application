import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function Profile() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);
  const [edit, setEdit] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
  });

  // ---------------- FETCH PROFILE ----------------
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/users/me");

      const data = res.data || {};

      setUser(data);

      setForm({
        name: data.name || "",
        email: data.email || "",
      });
    } catch (err) {
      console.error(err);

      if (err.response?.status === 403) {
        toast.error("Session expired. Please login again.");
      } else if (err.response?.status === 404) {
        toast.error("Profile not found.");
      } else if (!err.response) {
        toast.error("Server not reachable.");
      } else {
        toast.error("Some profile data could not be loaded.");
      }
    } finally {
      setLoading(false);
    }
  };

  // ---------------- UPDATE PROFILE ----------------
  const updateProfile = async () => {
    try {
      await API.put("/users/update", form);
      toast.success("Profile updated");
      setEdit(false);
      fetchProfile();
    } catch {
      toast.error("Update failed");
    }
  };

  // ---------------- PASSWORD ----------------
  const changePassword = async () => {
    if (!passwords.oldPassword || !passwords.newPassword) {
      return toast.error("Fill all password fields");
    }

    try {
      await API.post("/users/change-password", passwords);
      toast.success("Password updated");
      setPasswords({ oldPassword: "", newPassword: "" });
    } catch {
      toast.error("Password change failed");
    }
  };

  // ---------------- UPLOAD PHOTO ----------------
  const uploadPhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      return toast.error("Max file size is 2MB");
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await API.post("/users/upload-photo", formData);
      setUser(res.data || user);
      toast.success("Photo updated");
    } catch (err) {
      console.error(err);
      toast.error("Upload failed");
    }
  };

  // ---------------- FALLBACKS ----------------
  const name = user?.name || "User";
  const email = user?.email || "Not available";
  const role = user?.role || "Customer";
  const lastLogin = user?.lastLogin
    ? new Date(user.lastLogin).toLocaleString()
    : "First Login";

  const profileImage =
    user?.profileImageUrl ||
    `https://ui-avatars.com/api/?name=${name}&background=6366f1&color=fff`;

  // ---------------- LOADING UI ----------------
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="flex justify-center items-center h-[80vh]">
          <div className="animate-pulse text-gray-500 text-lg">
            Loading profile...
          </div>
        </div>
      </div>
    );
  }

  // ---------------- UI ----------------
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <div className="p-6 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-6"
        >
          {/* HEADER */}
          <h2 className="text-2xl font-bold text-center mb-6">My Profile</h2>

          {/* PROFILE IMAGE */}
          <div className="flex flex-col items-center mb-5">
            <img
              src={profileImage}
              alt="profile"
              className="w-28 h-28 rounded-full object-cover border-4 border-indigo-500 shadow"
            />

            <label className="mt-3 text-sm text-indigo-600 cursor-pointer hover:underline">
              Change Photo
              <input type="file" onChange={uploadPhoto} className="hidden" />
            </label>
          </div>

          {/* USER META */}
          <div className="text-center mb-4">
            <p className="text-lg font-semibold">{name}</p>
            <p className="text-sm text-gray-500">{email}</p>

            <div className="mt-2 text-xs text-gray-400">
              Role: <span className="font-medium">{role}</span>
            </div>

            <div className="text-xs text-gray-400 mt-1">
              Last Login: {lastLogin}
            </div>
          </div>

          {/* EDIT FORM */}
          <div className="mt-5 space-y-3">
            <input
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
              value={form.name}
              disabled={!edit}
              placeholder="Enter name"
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
              value={form.email}
              disabled={!edit}
              placeholder="Enter email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            {!edit ? (
              <button
                onClick={() => setEdit(true)}
                className="w-full bg-indigo-500 text-white p-3 rounded-lg hover:bg-indigo-600"
              >
                Edit Profile
              </button>
            ) : (
              <button
                onClick={updateProfile}
                className="w-full bg-green-500 text-white p-3 rounded-lg hover:bg-green-600"
              >
                Save Changes
              </button>
            )}
          </div>

          {/* PASSWORD SECTION */}
          <div className="mt-6 border-t pt-4">
            <h3 className="font-semibold mb-3">Change Password</h3>

            <input
              type="password"
              placeholder="Old Password"
              className="w-full mb-2 p-2 border rounded"
              value={passwords.oldPassword}
              onChange={(e) =>
                setPasswords({
                  ...passwords,
                  oldPassword: e.target.value,
                })
              }
            />

            <input
              type="password"
              placeholder="New Password"
              className="w-full mb-3 p-2 border rounded"
              value={passwords.newPassword}
              onChange={(e) =>
                setPasswords({
                  ...passwords,
                  newPassword: e.target.value,
                })
              }
            />

            <button
              onClick={changePassword}
              className="w-full bg-red-500 text-white p-2 rounded hover:bg-red-600"
            >
              Update Password
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
