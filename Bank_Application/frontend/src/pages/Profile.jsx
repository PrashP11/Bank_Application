import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function Profile() {
  const [user, setUser] = useState({});
  const [loading, setLoading] = useState(true);

  const [edit, setEdit] = useState(false);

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

        <div className="flex justify-center items-center h-[80vh]">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

            <p className="text-gray-500 dark:text-gray-300">
              Loading profile...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 overflow-hidden">
      <Navbar />

      <div className="relative p-6 flex justify-center items-center min-h-[90vh]">

        {/* BACKGROUND GLOW */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-indigo-500/20 blur-3xl rounded-full"></div>

        <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/20 blur-3xl rounded-full"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 25 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="
            relative
            w-full max-w-2xl
            bg-white/70 dark:bg-gray-800/70
            backdrop-blur-2xl
            border border-white/20 dark:border-gray-700
            rounded-3xl
            shadow-[0_20px_80px_rgba(0,0,0,0.25)]
            overflow-hidden
          "
        >

          {/* TOP BANNER */}
          <div className="h-36 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 relative">

            <div className="absolute inset-0 bg-black/10"></div>

            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative"
              >
                <img
                  src={profileImage}
                  alt="profile"
                  onError={(e) => {
                    e.target.src = defaultProfile;
                  }}
                  className="
                    w-32 h-32 rounded-full
                    object-cover
                    border-[5px] border-white dark:border-gray-800
                    shadow-2xl
                    bg-white
                  "
                />

                {/* CAMERA OVERLAY */}
                <label
                  className="
                    absolute bottom-1 right-1
                    bg-indigo-600 hover:bg-indigo-700
                    p-2 rounded-full
                    cursor-pointer
                    shadow-lg
                    transition
                  "
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 7h4l2-2h6l2 2h4v12H3V7z"
                    />
                  </svg>

                  <input
                    type="file"
                    onChange={uploadPhoto}
                    className="hidden"
                  />
                </label>
              </motion.div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="pt-20 px-8 pb-8">

            {/* USER DETAILS */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold">
                {name}
              </h2>

              <p className="text-gray-500 dark:text-gray-300 mt-1">
                {email}
              </p>

              <div className="flex justify-center gap-3 mt-4 flex-wrap">

                <div className="
                  px-4 py-1 rounded-full
                  bg-indigo-500/10
                  text-indigo-600 dark:text-indigo-300
                  text-sm font-medium
                  border border-indigo-500/20
                ">
                  {role}
                </div>

                <div className="
                  px-4 py-1 rounded-full
                  bg-green-500/10
                  text-green-600 dark:text-green-300
                  text-sm font-medium
                  border border-green-500/20
                ">
                  Active Account
                </div>
              </div>

              <p className="text-xs text-gray-400 mt-4">
                Last Login: {lastLogin}
              </p>
            </div>

            {/* PROFILE FORM */}
            <div className="
              bg-gray-50/80 dark:bg-gray-900/40
              rounded-2xl
              p-6
              border border-gray-200 dark:border-gray-700
              backdrop-blur-xl
            ">
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-lg font-semibold">
                  Personal Information
                </h3>

                {!edit && (
                  <button
                    onClick={() => setEdit(true)}
                    className="
                      px-4 py-2 rounded-xl
                      bg-indigo-600 hover:bg-indigo-700
                      text-white text-sm
                      shadow-lg shadow-indigo-500/30
                      transition
                    "
                  >
                    Edit
                  </button>
                )}
              </div>

              <div className="space-y-4">

                <div>
                  <label className="text-sm text-gray-500 dark:text-gray-400">
                    Full Name
                  </label>

                  <input
                    value={form.name}
                    disabled={!edit}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                    className="
                      mt-1 w-full p-3 rounded-xl
                      bg-white dark:bg-gray-800
                      border border-gray-300 dark:border-gray-700
                      focus:ring-2 focus:ring-indigo-500
                      outline-none
                      disabled:opacity-70
                    "
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-500 dark:text-gray-400">
                    Email Address
                  </label>

                  <input
                    value={form.email}
                    disabled={!edit}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                    className="
                      mt-1 w-full p-3 rounded-xl
                      bg-white dark:bg-gray-800
                      border border-gray-300 dark:border-gray-700
                      focus:ring-2 focus:ring-indigo-500
                      outline-none
                      disabled:opacity-70
                    "
                  />
                </div>

                {edit && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={updateProfile}
                    className="
                      w-full mt-2 p-3 rounded-xl
                      bg-green-600 hover:bg-green-700
                      text-white font-medium
                      shadow-lg shadow-green-500/20
                      transition
                    "
                  >
                    Save Changes
                  </motion.button>
                )}
              </div>
            </div>

            {/* SECURITY SECTION */}
            <div className="
              mt-6
              bg-gray-50/80 dark:bg-gray-900/40
              rounded-2xl
              p-6
              border border-gray-200 dark:border-gray-700
            ">
              <h3 className="text-lg font-semibold mb-4">
                Security Settings
              </h3>

              {!showPasswordFields ? (
                <button
                  onClick={() =>
                    setShowPasswordFields(true)
                  }
                  className="
                    w-full p-3 rounded-xl
                    bg-red-600 hover:bg-red-700
                    text-white font-medium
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
                  className="space-y-3"
                >
                  <input
                    type="password"
                    placeholder="Current Password"
                    value={passwords.oldPassword}
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        oldPassword:
                          e.target.value,
                      })
                    }
                    className="
                      w-full p-3 rounded-xl
                      bg-white dark:bg-gray-800
                      border border-gray-300 dark:border-gray-700
                      focus:ring-2 focus:ring-red-500
                      outline-none
                    "
                  />

                  <input
                    type="password"
                    placeholder="New Password"
                    value={passwords.newPassword}
                    onChange={(e) =>
                      setPasswords({
                        ...passwords,
                        newPassword:
                          e.target.value,
                      })
                    }
                    className="
                      w-full p-3 rounded-xl
                      bg-white dark:bg-gray-800
                      border border-gray-300 dark:border-gray-700
                      focus:ring-2 focus:ring-red-500
                      outline-none
                    "
                  />

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={changePassword}
                      className="
                        flex-1 p-3 rounded-xl
                        bg-green-600 hover:bg-green-700
                        text-white font-medium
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
                        flex-1 p-3 rounded-xl
                        bg-gray-500 hover:bg-gray-600
                        text-white font-medium
                        transition
                      "
                    >
                      Cancel
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}