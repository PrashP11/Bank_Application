import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function Profile() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);

  const [edit, setEdit] = useState(false);

  // NEW STATE
  const [showPasswordFields, setShowPasswordFields] =
    useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
  });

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
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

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

  const changePassword = async () => {
    if (
      !passwords.oldPassword ||
      !passwords.newPassword
    ) {
      return toast.error("Fill all password fields");
    }

    try {
      await API.post(
        "/users/change-password",
        passwords
      );

      toast.success("Password updated");

      setPasswords({
        oldPassword: "",
        newPassword: "",
      });

      // HIDE PASSWORD FIELDS AFTER SUCCESS
      setShowPasswordFields(false);
    } catch {
      toast.error("Password change failed");
    }
  };

  const uploadPhoto = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/users/upload-photo",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(res.data || user);

      toast.success("Photo updated");
    } catch (err) {
      console.log(err.response?.status);
      console.log(err.response?.data);

      toast.error("Upload failed");
    }
  };

  const name = user?.name || "User";

  const email = user?.email || "Not available";

  const role = user?.role || "Customer";

  const lastLogin = user?.lastLogin
    ? new Date(user.lastLogin).toLocaleString()
    : "First Login";

  // DEFAULT PROFILE IMAGE
  const defaultProfile =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  const profileImage =
    user?.profileImageUrl &&
    user.profileImageUrl.trim() !== ""
      ? user.profileImageUrl
      : defaultProfile;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
        <Navbar />

        <div className="flex justify-center items-center h-[80vh] text-gray-500 dark:text-gray-300">
          Loading profile...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />

      <div className="p-6 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            w-full max-w-lg
            bg-white/80 dark:bg-gray-800/70
            backdrop-blur-xl
            border border-gray-200 dark:border-gray-700
            rounded-2xl shadow-2xl
            p-6
            relative
            overflow-hidden
          "
        >
          {/* Glow Effects */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full"></div>

          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full"></div>

          {/* HEADER */}
          <h2 className="text-2xl font-bold text-center mb-6">
            My Profile
          </h2>

          {/* PROFILE IMAGE */}
          <div className="flex flex-col items-center mb-5">
            <img
              src={profileImage}
              alt="profile"
              onError={(e) => {
                e.target.src =
                  "https://cdn-icons-png.flaticon.com/512/149/149071.png";
              }}
              className="
                w-28 h-28 rounded-full object-cover
                border-4 border-indigo-500
                shadow-lg shadow-indigo-500/30
                bg-white
              "
            />

            <label className="mt-3 text-sm text-indigo-500 cursor-pointer hover:underline">
              Change Photo

              <input
                type="file"
                onChange={uploadPhoto}
                className="hidden"
              />
            </label>
          </div>

          {/* USER INFO */}
          <div className="text-center mb-6">
            <p className="text-lg font-semibold">
              {name}
            </p>

            <p className="text-sm text-gray-500 dark:text-gray-300">
              {email}
            </p>

            <div className="mt-2 text-xs text-gray-400">
              Role:{" "}
              <span className="font-medium">
                {role}
              </span>
            </div>

            <div className="text-xs text-gray-400 mt-1">
              Last Login: {lastLogin}
            </div>
          </div>

          {/* EDIT PROFILE */}
          <div className="space-y-3">
            <input
              className="
                w-full p-3 rounded-lg
                bg-gray-50 dark:bg-gray-900
                border border-gray-300 dark:border-gray-700
                focus:ring-2 focus:ring-indigo-500 outline-none
              "
              value={form.name}
              disabled={!edit}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />

            <input
              className="
                w-full p-3 rounded-lg
                bg-gray-50 dark:bg-gray-900
                border border-gray-300 dark:border-gray-700
                focus:ring-2 focus:ring-indigo-500 outline-none
              "
              value={form.email}
              disabled={!edit}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
            />

            {!edit ? (
              <button
                onClick={() => setEdit(true)}
                className="
                  w-full p-3 rounded-lg
                  bg-indigo-600 hover:bg-indigo-700
                  text-white
                  shadow-lg shadow-indigo-500/30
                  transition
                "
              >
                Edit Profile
              </button>
            ) : (
              <button
                onClick={updateProfile}
                className="
                  w-full p-3 rounded-lg
                  bg-green-600 hover:bg-green-700
                  text-white
                  shadow-lg shadow-green-500/30
                  transition
                "
              >
                Save Changes
              </button>
            )}
          </div>

          {/* PASSWORD SECTION */}
          <div className="mt-6 border-t border-gray-300 dark:border-gray-700 pt-4">
            <h3 className="font-semibold mb-3">
              Security
            </h3>

            
            {!showPasswordFields ? (
              <button
                onClick={() =>
                  setShowPasswordFields(true)
                }
                className="
                  w-full p-3 rounded-lg
                  bg-red-600 hover:bg-red-700
                  text-white
                  shadow-lg shadow-red-500/20
                  transition
                "
              >
                Change Password
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <input
                  type="password"
                  placeholder="Old Password"
                  className="
                    w-full mb-2 p-2 rounded-lg
                    bg-gray-50 dark:bg-gray-900
                    border border-gray-300 dark:border-gray-700
                  "
                  value={passwords.oldPassword}
                  onChange={(e) =>
                    setPasswords({
                      ...passwords,
                      oldPassword:
                        e.target.value,
                    })
                  }
                />

                <input
                  type="password"
                  placeholder="New Password"
                  className="
                    w-full mb-3 p-2 rounded-lg
                    bg-gray-50 dark:bg-gray-900
                    border border-gray-300 dark:border-gray-700
                  "
                  value={passwords.newPassword}
                  onChange={(e) =>
                    setPasswords({
                      ...passwords,
                      newPassword:
                        e.target.value,
                    })
                  }
                />

                <div className="flex gap-3">
                  <button
                    onClick={changePassword}
                    className="
                      flex-1 p-2 rounded-lg
                      bg-green-600 hover:bg-green-700
                      text-white
                      shadow-lg shadow-green-500/20
                      transition
                    "
                  >
                    Update Password
                  </button>

                  <button
                    onClick={() => {
                      setShowPasswordFields(false);

                      setPasswords({
                        oldPassword: "",
                        newPassword: "",
                      });
                    }}
                    className="
                      flex-1 p-2 rounded-lg
                      bg-gray-500 hover:bg-gray-600
                      text-white
                      transition
                    "
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}